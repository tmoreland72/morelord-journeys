import {assert} from '../../../morelord-core/scripts/testing/in-game.js';
import {createJourney} from '../domain/journey.mjs';
import {createRoute} from '../domain/route.mjs';
import {readyJourney,beginTravelDay} from '../domain/engine.mjs';
const ID='morelord-journeys';
const wait=async (fn,label)=>{for(let i=0;i<200;i++){if(fn())return;await new Promise(r=>setTimeout(r,30));}throw Error('Journey UI did not update: '+label);};

export async function verifyCampCallouts({onRendered=async()=>{}}={}) {
 assert(game.world.id==='dev1'&&game.user.isGM,'Dev1 GM required.');
 const snapshot=Object.fromEntries(['activeJourney','journeyUndo','journeyPlannerDefaults'].map(key=>[key,structuredClone(game.settings.get(ID,key))]));
 const originalCore=globalThis.MorelordCore;
 const encounters=game.modules.get('morelord-encounters'),encounterAPI=encounters?.api;
 let actor,app;const id='camp-ui-'+foundry.utils.randomID();
 const capture=async (label,selector)=>{
  for(const theme of ['dark','light'])for(const width of [1000,560]){
   app.element.classList.remove('theme-dark','theme-light');app.element.classList.add('themed','theme-'+theme);app.element.style.colorScheme=theme;app.setPosition({width});
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
   const target=app.element.querySelector(selector);target.scrollIntoView({block:'center'});
   assert(target.scrollWidth<=target.clientWidth+2,'Callout/control fits the window.');
   if(selector==='.journey-discovery-cost'){
    const days=target.querySelector('.ml-stepper').getBoundingClientRect(),thirds=target.querySelector('select').getBoundingClientRect();
    assert(days.right<=thirds.left+1||days.bottom<=thirds.top+1,'Discovery Days component does not overlap Thirds.');
   }
   await onRendered(app,`${label}-${theme}-${width}`);
  }
 };
 try{
  actor=await Actor.create({name:'Journey UI regression',type:'character'});
  app=new MorelordJourneys.applications.JourneyApplication();
  await game.settings.set(ID,'activeJourney',null);await app.render({force:true});
  assert(app.element.querySelector('[data-action="createJourney"]')?.textContent.trim()==='Start Journey','Planner primary action is Start Journey.');
  const days=app.element.querySelector('[name="lengthDays"]');
  assert(days?.type==='number'&&days.closest('.ml-stepper'),'Route Length Days uses Core number component.');
  const original=Number(days.value);days.closest('.ml-stepper').querySelector('[data-ml-number-step="1"]').click();
  assert(Number(days.value)===original+1,'Route Length increment retains the original field value.');
  assert(app.element.querySelector('[name="lengthThirds"]').tagName==='SELECT','Thirds remains a dropdown.');
  await onRendered(app,'journey-route-days');
  let journey=readyJourney(createJourney({id,route:createRoute({id,origin:{name:'Test'},destination:{name:'End'},lengthSteps:9}),travelers:[{actorUuid:actor.uuid,name:actor.name}],steps:{camp:true,sleep:true,nightEncounters:true}}));
  await game.settings.set(ID,'activeJourney',journey);await app.render({force:true});
  const remainingDays=app.element.querySelector('[name="remainingDays"]');
  assert(remainingDays?.closest('.ml-stepper'),'Adjust Remaining Travel Days uses the Core number component.');
  remainingDays.closest('.ml-stepper').querySelector('[data-ml-number-step="1"]').click();
  assert(remainingDays.value==='4','Days remaining increment updates the original field.');
  journey=beginTravelDay(journey);
  journey.currentDay.pace='normal';journey.currentDay.baseProgressSteps=3;journey.phase='camp';
  journey.currentDay.nightEncounterCheck={method:'nightDice',danger:5,dieFaces:4,intervalHours:2,results:[1,3,3,3],triggers:1,cancellations:0,encounterCount:1,encounters:[{id:'fixture-night',watchIndex:2,startHour:4,endHour:6,unwatched:true}]};
  await game.settings.set(ID,'activeJourney',journey);await app.render({force:true});
  let row=app.element.querySelector('[data-night-encounter-id="fixture-night"]');
  const duration=row.querySelector('[data-night-hours]'),stepper=duration.closest('.ml-stepper');
  assert(stepper.dataset.size==='compact'&&stepper.getBoundingClientRect().width<=180,'Duration stepper is compact.');
  row.querySelector('[data-night-increase]').click();
  await wait(()=>game.settings.get(ID,'activeJourney').currentDay.sleepInterruptions?.some(r=>r.hours===2),'duration increase');
  await app.render({force:true});row=app.element.querySelector('section[data-night-encounter-id="fixture-night"]');
  row.querySelector('[data-night-decrease]').click();row.querySelector('[data-night-decrease]').click();
  await wait(()=>game.settings.get(ID,'activeJourney').currentDay.sleepInterruptions?.some(r=>r.hours===0),'duration zero');
  await app.render({force:true});row=app.element.querySelector('section[data-night-encounter-id="fixture-night"]');
  assert(row.querySelector('[data-night-decrease]').disabled&&row.querySelector('[data-night-decrease]').dataset.tooltip,'Core explains the zero-hour bound.');
  const open=row.querySelector('[data-action="openMorelordEncounters"]');
  assert(open.closest('.ml-callout')?.dataset.tone==='success','Night Encounters is a success action callout like Camp Downtime.');
  assert(open.dataset.nightEncounterId==='fixture-night','Callout retains the specific night encounter context.');
  if(encounters?.active){let options;encounters.api={...encounterAPI,open:async data=>{options=data;}};open.click();await wait(()=>options,'encounter launch');assert(options.encounterCount===1&&options.detection.mode==='activePerception','Callout sends night encounter context.');encounters.api=encounterAPI;}
  await capture('journey-camp-callout','[data-night-encounter-id="fixture-night"]');
  journey=structuredClone(game.settings.get(ID,'activeJourney'));journey.phase='encounters';journey.currentDay.encounterCheck={method:'partyDice',outcome:'encounter',encounterCount:1,travelerRolls:[],danger:1,dieFaces:6,totalRolls:1,ones:1,maximums:0};
  await game.settings.set(ID,'activeJourney',journey);await app.render({force:true});
  const delay=app.element.querySelector('[name="encounterDelayDays"]');
  assert(delay.closest('.ml-stepper')&&delay.min==='0','Encounter Time Delay Days uses Core number component.');
  delay.closest('.ml-stepper').querySelector('[data-ml-number-step="1"]').click();assert(delay.value==='1','Time Delay Days increments.');
  const remaining=app.element.querySelector('[name="remainingDays"]');
  if(remaining)assert(remaining.closest('.ml-stepper'),'Days remaining uses the same number component.');
  delay.scrollIntoView({block:'center'});await onRendered(app,'journey-delay-days');
  journey.phase='discovery';journey.roles.observerUuid=actor.uuid;
  journey.currentDay.roleRollResults={discovery:{actorUuid:actor.uuid,actorName:actor.name,outcome:'success',total:15,natural:15}};
  await game.settings.set(ID,'activeJourney',journey);await app.render({force:true});
  let discoveryDays=app.element.querySelector('[name="discoveryCostDays"]');
  let discoveryStepper=discoveryDays.closest('.ml-stepper');
  assert(discoveryStepper&&discoveryDays.min==='0'&&discoveryDays.step==='1','Discovery Time Cost Days uses the Core integer number component.');
  assert(discoveryStepper.querySelector('[data-ml-number-step="-1"]').disabled,'Discovery cannot decrement below zero.');
  discoveryStepper.querySelector('[data-ml-number-step="1"]').click();
  assert(discoveryDays.value==='1','Discovery increment updates the existing time-cost field.');
  discoveryStepper.querySelector('[data-ml-number-step="-1"]').click();
  assert(discoveryDays.value==='0','Discovery decrement returns to zero.');
  assert(app.element.querySelector('[name="discoveryCostThirds"]').tagName==='SELECT','Discovery Thirds remains a dropdown.');
  await capture('journey-discovery-days','.journey-discovery-cost');
  journey.currentDay.roleRollResults.discovery.outcome='failure';
  await game.settings.set(ID,'activeJourney',journey);await app.render({force:true});
  discoveryDays=app.element.querySelector('[name="discoveryCostDays"]');discoveryStepper=discoveryDays.closest('.ml-stepper');
  assert(discoveryDays.disabled&&discoveryDays.value==='0'&&[...discoveryStepper.querySelectorAll('button')].every(button=>button.disabled&&button.dataset.tooltip),'Failed Discovery keeps the entire Days component disabled with explanations.');
  journey.phase='sleep';journey.currentDay.campSleepResults=[{actorUuid:actor.uuid,actorName:actor.name,requestId:'fixture-rest',longRestCompleted:true,succeeded:true,sleepHours:8,requiredSleepHours:6,interruptionHours:0,restAssessment:{eligibleToStart:true,ignoredInterruptions:[]}}];
  await game.settings.set(ID,'activeJourney',journey);await app.render({force:true});
  const rest=app.element.querySelector('[data-action="sendLongRests"]');
  assert(rest?.closest('.ml-callout')?.dataset.tone==='success','Send Long Rest Buttons uses a success action callout.');
  const sent=[];globalThis.MorelordCore={...originalCore,chatRequests:{...originalCore.chatRequests,create:async data=>{sent.push(data);}}};
  rest.click();await wait(()=>sent.length>0,'long rest request');assert(sent.length===1&&sent[0].actorUuid===actor.uuid&&sent[0].type==='journeys.longRest','Rest callout sends only the eligible fixture request.');
  globalThis.MorelordCore=originalCore;
  await capture('journey-long-rest-callout','.ml-journeys-long-rest-callout');
 }finally{
  globalThis.MorelordCore=originalCore;if(encounters)encounters.api=encounterAPI;
  await app?.close();for(const [key,value]of Object.entries(snapshot))await game.settings.set(ID,key,value);
  for(const message of [...game.messages].filter(m=>m.getFlag(ID,'journeyProgress')?.journeyId===id))await message.delete();
  await actor?.delete();
 }
}
