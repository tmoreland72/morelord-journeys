import {runInGameTests,assert} from '../../../morelord-core/scripts/testing/in-game.js';
import {createJourney} from '../domain/journey.mjs';
import {createRoute} from '../domain/route.mjs';
import {readyJourney,beginTravelDay,completeTravelDay} from '../domain/engine.mjs';
import {JourneyApplication} from '../apps/journey-app.mjs';
import {requestSkipStep,UNDO_SETTING} from '../services/journey-undo-service.mjs';
const ID='morelord-journeys';
const wait=async (fn,label='step update')=>{for(let i=0;i<200;i++){if(fn())return;await new Promise(r=>setTimeout(r,50));}throw Error(`Timed out waiting for Skip Step: ${label}; phase=${game.settings.get(ID,'activeJourney')?.phase}; dialog=${document.querySelector('.ml-confirm-dialog')?.outerHTML?.slice(-1600)}; notices=${[...document.querySelectorAll('#notifications .notification')].map(n=>n.textContent).join('|')}`);};

export async function runJourneySkipTests({onRendered=async()=>{}}={}) {
 return runInGameTests({checks:[{id:'journeys.skip-current-step',async run(){
  assert(game.world.id==='dev1'&&game.user.isGM,'Dev1 GM required.');
  const prior=structuredClone(game.settings.get(ID,'activeJourney'));
  const undo=structuredClone(game.settings.get(ID,UNDO_SETTING));
  const id='skip-regression-'+foundry.utils.randomID();
  let app;
  const originalCore=globalThis.MorelordCore;
  // Keep the disposable journey on this test client's registered GM authority.
  globalThis.MorelordCore={...originalCore,users:{...originalCore.users,list:(...args)=>[...originalCore.users.list(...args)].sort((a,b)=>Number(b.id===game.user.id)-Number(a.id===game.user.id))}};
  try{
   const route=createRoute({id,origin:{name:'Test Start'},destination:{name:'Test End'},lengthSteps:12,danger:1,discoveryDC:10,resourcesDC:10,navigationDC:10});
   const steps=Object.fromEntries(['weather','pace','encounters','discovery','navigation','pressOn','foraging','camp','sleep','nightEncounters'].map(s=>[s,true]));
   let journey=beginTravelDay(readyJourney(createJourney({id,route,steps})));
   journey.currentDay.pendingRoleRoll={id:'skip-fixture-request'};
   await game.settings.set(ID,'activeJourney',journey);
   await game.settings.set(ID,UNDO_SETTING,{checkpoints:[]});
   app=new JourneyApplication();await app.render({force:true});
   let button=app.element.querySelector('[data-action="skipStep"]');
   assert(button&&!button.disabled,'Current step has a GM Skip Step button.');
   button.click();
   await wait(()=>document.querySelector('.ml-confirm-dialog button[data-action="no"]'),'cancel dialog');
   document.querySelector('.ml-confirm-dialog button[data-action="no"]').click();
   await wait(()=>!document.querySelector('.ml-confirm-dialog'));
   assert(game.settings.get(ID,'activeJourney').phase==='weather','Cancelling preserves the current step.');
   await new Promise(r=>setTimeout(r,100));
   app.element.querySelector('[data-action="skipStep"]').click();
   await wait(()=>document.querySelector('.ml-confirm-dialog button[data-action="yes"]'),'accept dialog');
   document.querySelector('.ml-confirm-dialog button[data-action="yes"]').click();
   await wait(()=>game.settings.get(ID,'activeJourney').phase==='pace','pace transition');
   let rejected=false;try{await requestSkipStep(journey);}catch{rejected=true;}
   assert(rejected,'A stale/double skip cannot skip the following step.');
   journey=game.settings.get(ID,'activeJourney');
   assert(journey.currentDay.phases.weather.skipped&&journey.currentDay.pendingRoleRoll===null,'Skip is recorded and pending requests are cancelled.');
   await app.render({force:true});
   assert(app.element.textContent.includes('Skipped by GM'),'Expedition log identifies the skipped step.');
   for(const theme of ['dark','light'])for(const width of [960,560]){
    app.element.classList.remove('theme-dark','theme-light');app.element.classList.add('themed','theme-'+theme);app.element.style.colorScheme=theme;app.setPosition({width});
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const skip=app.element.querySelector('[data-action="skipStep"]');
    assert(skip.getBoundingClientRect().right<=app.element.getBoundingClientRect().right,'Skip control fits the window.');
    await onRendered(app,`journey-skip-${theme}-${width}`);
   }
   while(journey.phase!=='dayComplete')journey=await requestSkipStep(journey);
   assert(journey.currentDay.progressModifiers.length===0,'Skipping applies no travel modifiers.');
   const next=beginTravelDay(completeTravelDay(journey));
   assert(next.phase==='weather'&&Object.keys(next.currentDay.phases).length===0,'Next day starts normally with no inherited skips.');
  }finally{
   for(const dialog of [...foundry.applications.instances.values()].filter(a=>a.element?.classList?.contains('ml-confirm-dialog')))await dialog.close();
   await app?.close();
   globalThis.MorelordCore=originalCore;
   await game.settings.set(ID,'activeJourney',prior);
   await game.settings.set(ID,UNDO_SETTING,undo);
   for(const message of [...game.messages].filter(m=>m.getFlag(ID,'journeyProgress')?.journeyId===id))await message.delete();
  }
 }}]});
}
