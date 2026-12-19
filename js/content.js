// iForm: innehåll (texter, muskler, utrustning, färdiga pass, program och sökord).
// Här finns bara data. Logiken ligger i app.js.

// Alla texter i appen, på svenska och engelska. Samma nycklar i båda språken.
const T={
 sv:{
  // Allmänt
  ok:"OK",close:"Stäng",all:"Alla",edit:"Ändra",save:"Spara",cancel:"Avbryt",del:"Ta bort",deleted:"Borttaget",
  saved:"Sparat",done:"Klar",remove:"Ta bort",moveUp:"Flytta upp",moveDown:"Flytta ner",change:"Ändra",
  backBtn:"Tillbaka",again:"Kör igen",cont:"Fortsätt där du slutade",showList:"Visa",
  // Menyn
  home:"Hem",body:"Kropp",search:"Sök",pass:"Pass",hist:"Historik",equip:"Utrustning",
  // Hem
  greet:["God natt","God morgon","God dag","God kväll"],todayQ:"Vad vill du träna idag?",
  pickBody:"Välj muskel på kroppen",pickBodySub:"Tryck på det område du vill träna",searchEx:"Sök övning",
  areas:"Snabbval område",armsLbl:"Armar",legsLbl:"Ben",byType:"Träna efter typ",week:"Den här veckan",
  weekTxt:(n,d)=>n?`${n} övningar loggade på ${d} ${d===1?"dag":"dagar"}`:"Inget loggat än den här veckan. Dags att köra!",
  days:["M","T","O","T","F","L","S"],yourEq:"Din utrustning",onlyBody:"Bara kroppsvikt",favs:"Favoriter",
  recent:"Senaste pass",installTip:"Gör iForm till en app: tryck på Dela-knappen och välj Lägg till på hemskärmen.",
  // Kroppskarta
  front:"Framsida",back:"Baksida",tap:"Tryck på en muskel för att se övningar",
  nEx:n=>`${n} ${n===1?"övning":"övningar"}`,exFor:"Övningar för",
  // Övningar
  type:{strength:"Styrka",mobility:"Rörlighet",balance:"Balans",cardio:"Kondition",yoga:"Yoga"},
  lvl:{beginner:"Nybörjare",intermediate:"Medel",expert:"Avancerad"},
  noEx:"Inga övningar passar din utrustning här än.",equipment:"Utrustning",bodyweight:"Kroppsvikt",steps:"Så gör du",
  frames:"Bilden växlar mellan start- och slutläge.",noImg:"Bild saknas för den här övningen",
  credit:"Bilder: Free Exercise DB (fri att använda)",howTo:"Bild och steg",
  // Logga och favoriter
  log:"Logga som gjord idag",logTitle:"Logga passet",notePh:"Hur gick det? Skriv vad du gjorde eller hur det kändes.",
  saveLog:"Spara i loggen",logged:"Loggat!",last:"Senast",useLast:"Samma som förra",noNote:"Ingen anteckning",
  fav:"Spara som favorit",unfav:"Ta bort favorit",favd:"Sparad som favorit",
  histEmpty:"Inget loggat än. Logga en övning så syns den här.",
  // Sök
  searchPh:"Sök övning, muskel eller utrustning …",lvlAll:"Alla nivåer",
  moreEq:n=>`${n} till behöver utrustning du inte har`,showThem:"Visa dem",hideThem:"Dölj dem",missing:"Du saknar",
  tryQ:"Prova att söka på",sugg:["hantel","stretch","mage","utan utrustning","rumpa","axlar","balans"],
  noHit:"Inga träffar. Prova ett annat ord.",
  // Utrustning
  equipIntro:"Bocka i det du har hemma. Övningar med den utrustningen kommer med i förslagen.",
  // Säkerhetskopia
  bkTitle:"Säkerhetskopia",
  bkIntro:"Allt du loggar sparas bara i telefonen. Spara en kopia som fil, till exempel i Filer, iCloud eller som mejl till dig själv, så kan du läsa in den igen om något försvinner eller om du byter telefon.",
  bkSave:"Spara säkerhetskopia",bkSaveShort:"Spara",bkLoad:"Läs in",bkLast:d=>`Senast sparad ${d}`,
  bkNever:"Ingen säkerhetskopia sparad än",bkSaved:"Säkerhetskopian är sparad",
  bkLoaded:(n,m)=>`Inläst: ${n} ${n===1?"ny logg":"nya loggar"}${m?` och ${m} ${m===1?"ny mall":"nya mallar"}`:""}`,
  bkNothing:"Allt i filen fanns redan i appen",bkBad:"Filen är ingen säkerhetskopia från iForm",
  bkRemind:"Dags att spara en säkerhetskopia",bkRemindSub:n=>`${n} loggar finns bara i telefonen.`,
  // Pass
  woIntro:"Bygg ett pass av flera övningar, bocka av dem medan du kör och spara passet som mall.",
  woStartEmpty:"Starta tomt pass",woMine:"Dina mallar",woSuggest:"Förslag",woAgain:"Kör ett tidigare pass igen",
  woDefName:d=>`Pass ${d}`,woName:"Passets namn",woProgress:(a,b)=>`${a} av ${b} klara`,
  woElapsed:m=>`Pågått ${m} min`,woEmpty:"Passet är tomt. Lägg till övningar från kroppen eller sökningen med +.",
  woAdd:"Lägg till övningar",woSaveTpl:"Spara som mall",woTplSaved:"Mallen är sparad",
  woFinish:"Avsluta och spara passet",woCancel:"Avbryt passet",woCancelSure:"Tryck igen för att avbryta",
  woCancelled:"Passet är avbrutet",woFinished:"Passet är sparat i historiken",
  woNeedDone:"Bocka av minst en övning först",woAdded:n=>`Tillagd i passet (${n})`,woAlready:"Finns redan i passet",
  woBusy:"Avsluta eller avbryt pågående pass först",woStart:"Starta",woNEx:n=>`${n} ${n===1?"övning":"övningar"}`,
  woOngoing:"Pågående pass",woContinue:"Fortsätt",addToWo:"Lägg till i pass",woIn:"Finns i passet",
  woNotePh:"Anteckning, t.ex. hur det kändes",woRerun:"Kör passet igen",woDelSure:"Tryck igen för att ta bort",
  // Program
  progLbl:"Program",progNew:"Nytt program",progMine:"Mitt program",progStartNext:(k,n)=>`Starta pass ${k} · ${n}`,
  progStartK:k=>`Starta pass ${k}`,progWeek:n=>`${n} av 3 pass den här veckan`,progHow:"Så kör du programmet",
  progPick:"Gör till mitt program",progPicked:"Mitt program · tryck för att släppa",
  progPickedT:"Programmet är ditt ✨",progUnpickedT:"Programmet är inte längre valt",
  progDone:"Snyggt jobbat! ✨ Passet är klart",progNextLbl:(k,n)=>`Nästa: pass ${k} · ${n}`,progNext:"Nästa",
  progTotal:n=>`${n} pass klara totalt`,allProgs:n=>`Se alla ${n} program`,
  // Set och utveckling
  setAdd:"Lägg till set",sameSets:"Samma set som förra",reps:"Reps",kg:"Kg",sec:"Sek",toSec:"Räkna i sekunder i stället",
  toReps:"Räkna i reps i stället",setDel:"Ta bort set",progTitle:"Din utveckling",pb:"Personbästa",pbNew:"Nytt personbästa!",
  pbNewN:n=>n===1?"Nytt personbästa!":`Nytt personbästa i ${n} övningar!`,or:"eller",
  tryMore:(a,b)=>`Du har gjort ${a} två gånger i rad. Prova ${b} nästa gång.`,
  chartKg:"Tyngsta vikt varje gång",chartReps:"Flest reps i ett set varje gång",chartSec:"Längsta tid varje gång",
  logSettings:"Loggning",showKg:"Visa fält för vikt (kg)",
  showKgSub:"Stäng av om du bara vill logga reps. Vikten syns då inte någonstans i appen, men det du redan har skrivit finns kvar.",
  // Vad ska jag träna idag?
  restMode:"Senast tränat",restR0:"Vila · idag eller igår",restR1:"Redo · 2–3 dagar",restR2:"Dags igen · 4 dagar eller mer",
  restHint:"Färgerna räknas från övningarna du har loggat.",restEmpty:"Du har inte loggat något än, så allt är redo att tränas.",
  ago:d=>d==null?"Inte tränad än":d===0?"Tränad idag":d===1?"Tränad igår":`Tränad för ${d} dagar sedan`,
  todayLbl:"Dagens förslag",todayOther:"Ge mig ett annat",todayStart:"Starta passet",
  todayRest:d=>d===Infinity?"Inte tränat än":`Har vilat ${d} dagar`,todayFirst:"Ett bra första pass",
  todayCalm:"Lugn dag: rörlighet",todayCalmSub:"Det mesta har tränats de senaste dagarna",todayProg:"Nästa pass i ditt program",
  statTitle:"Din träning",streakLbl:n=>n===1?"vecka i rad":"veckor i rad",monthLbl:m=>`pass i ${m}`,
  topAreas:"Mest tränat senaste 4 veckorna",nLogged:n=>`${n} ${n===1?"övning":"övningar"}`,
  goalOff:"Av",goalSet:"Sätt ett veckomål",goalN:n=>`Veckomål: ${n} dagar`,
  goalProg:(a,g)=>`${Math.min(a,g)} av ${g} dagar klara`,goalDone:"Veckomålet är klart!",goalDays:n=>`${n} dagar`,
  // Timer
  timer:"Timer",timerHint:"Räkna ner när du håller, stretchar eller vilar.",startN:n=>`Starta ${n} s`,
  restN:n=>`Vila ${n} s`,rest:"Vila",tmDone:"Klart!",pause:"Pausa",play:"Starta",reset:"Börja om"
 },
 en:{
  // Allmänt
  ok:"OK",close:"Close",all:"All",edit:"Edit",save:"Save",cancel:"Cancel",del:"Delete",deleted:"Deleted",
  saved:"Saved",done:"Done",remove:"Remove",moveUp:"Move up",moveDown:"Move down",change:"Change",backBtn:"Back",
  again:"Do again",cont:"Pick up where you left off",showList:"Show",
  // Menyn
  home:"Home",body:"Body",search:"Search",pass:"Workout",hist:"History",equip:"Equipment",
  // Hem
  greet:["Good night","Good morning","Good afternoon","Good evening"],todayQ:"What do you want to train today?",
  pickBody:"Pick a muscle on the body",pickBodySub:"Tap the area you want to train",searchEx:"Search exercises",
  areas:"Quick pick area",armsLbl:"Arms",legsLbl:"Legs",byType:"Train by type",week:"This week",
  weekTxt:(n,d)=>n?`${n} exercises logged on ${d} ${d===1?"day":"days"}`:"Nothing logged yet this week. Time to go!",
  days:["M","T","W","T","F","S","S"],yourEq:"Your equipment",onlyBody:"Bodyweight only",favs:"Favourites",
  recent:"Recent workouts",installTip:"Make iForm an app: tap the Share button and choose Add to Home Screen.",
  // Kroppskarta
  front:"Front",back:"Back",tap:"Tap a muscle to see exercises",nEx:n=>`${n} ${n===1?"exercise":"exercises"}`,
  exFor:"Exercises for",
  // Övningar
  type:{strength:"Strength",mobility:"Mobility",balance:"Balance",cardio:"Cardio",yoga:"Yoga"},
  lvl:{beginner:"Beginner",intermediate:"Intermediate",expert:"Advanced"},
  noEx:"No exercises match your equipment here yet.",equipment:"Equipment",bodyweight:"Bodyweight",
  steps:"How to do it",frames:"The image switches between start and end position.",
  noImg:"No image for this exercise yet",credit:"Images: Free Exercise DB (public domain)",howTo:"Picture and steps",
  // Logga och favoriter
  log:"Log as done today",logTitle:"Log your workout",notePh:"How did it go? Write what you did or how it felt.",
  saveLog:"Save to log",logged:"Logged!",last:"Last time",useLast:"Same as last time",noNote:"No note",
  fav:"Save as favourite",unfav:"Remove favourite",favd:"Saved as favourite",
  histEmpty:"Nothing logged yet. Log an exercise and it shows up here.",
  // Sök
  searchPh:"Search exercise, muscle or equipment …",lvlAll:"All levels",
  moreEq:n=>`${n} more need equipment you don't have`,
  showThem:"Show them",hideThem:"Hide them",missing:"You lack",tryQ:"Try searching for",
  sugg:["dumbbell","stretch","abs","no equipment","glutes","shoulders","balance"],
  noHit:"No matches. Try another word.",
  // Utrustning
  equipIntro:"Tick what you have at home. Exercises using it will be included in suggestions.",
  // Säkerhetskopia
  bkTitle:"Backup",
  bkIntro:"Everything you log is stored only on this phone. Save a copy as a file, for example in Files, iCloud or as an email to yourself, so you can load it again if something is lost or you change phones.",
  bkSave:"Save backup",bkSaveShort:"Save",bkLoad:"Load",bkLast:d=>`Last saved ${d}`,bkNever:"No backup saved yet",
  bkSaved:"Backup saved",
  bkLoaded:(n,m)=>`Loaded: ${n} new ${n===1?"log entry":"log entries"}${m?` and ${m} new ${m===1?"template":"templates"}`:""}`,
  bkNothing:"Everything in the file was already in the app",bkBad:"The file is not an iForm backup",
  bkRemind:"Time to save a backup",bkRemindSub:n=>`${n} log entries exist only on this phone.`,
  // Pass
  woIntro:"Build a workout from several exercises, tick them off as you go and save it as a template.",
  woStartEmpty:"Start empty workout",woMine:"Your templates",woSuggest:"Suggestions",
  woAgain:"Repeat an earlier workout",woDefName:d=>`Workout ${d}`,woName:"Workout name",
  woProgress:(a,b)=>`${a} of ${b} done`,woElapsed:m=>`Running for ${m} min`,
  woEmpty:"The workout is empty. Add exercises from the body map or search with +.",woAdd:"Add exercises",
  woSaveTpl:"Save as template",woTplSaved:"Template saved",woFinish:"Finish and save workout",
  woCancel:"Cancel workout",woCancelSure:"Tap again to cancel",woCancelled:"Workout cancelled",
  woFinished:"Workout saved to history",woNeedDone:"Tick off at least one exercise first",
  woAdded:n=>`Added to workout (${n})`,woAlready:"Already in the workout",
  woBusy:"Finish or cancel the current workout first",woStart:"Start",woNEx:n=>`${n} ${n===1?"exercise":"exercises"}`,
  woOngoing:"Workout in progress",woContinue:"Continue",addToWo:"Add to workout",woIn:"In the workout",
  woNotePh:"Note, e.g. how it felt",woRerun:"Repeat workout",woDelSure:"Tap again to delete",
  // Program
  progLbl:"Program",progNew:"New program",progMine:"My program",progStartNext:(k,n)=>`Start workout ${k} · ${n}`,
  progStartK:k=>`Start workout ${k}`,progWeek:n=>`${n} of 3 workouts this week`,progHow:"How to run the program",
  progPick:"Make it my program",progPicked:"My program · tap to unpick",progPickedT:"The program is yours ✨",
  progUnpickedT:"Program no longer picked",progDone:"Great job! ✨ Workout complete",
  progNextLbl:(k,n)=>`Next: workout ${k} · ${n}`,progNext:"Next",progTotal:n=>`${n} workouts done in total`,
  allProgs:n=>`See all ${n} programs`,
  // Set och utveckling
  setAdd:"Add set",sameSets:"Same sets as last time",reps:"Reps",kg:"Kg",sec:"Sec",toSec:"Count seconds instead",
  toReps:"Count reps instead",setDel:"Remove set",progTitle:"Your progress",pb:"Personal best",pbNew:"New personal best!",
  pbNewN:n=>n===1?"New personal best!":`New personal best in ${n} exercises!`,or:"or",
  tryMore:(a,b)=>`You've done ${a} twice in a row. Try ${b} next time.`,
  chartKg:"Heaviest weight each time",chartReps:"Most reps in one set each time",chartSec:"Longest time each time",
  logSettings:"Logging",showKg:"Show weight fields (kg)",
  showKgSub:"Turn off to log reps only. Weight is then hidden everywhere in the app, but what you already entered is kept.",
  // What should I train today?
  restMode:"Last trained",restR0:"Rest · today or yesterday",restR1:"Ready · 2–3 days",restR2:"Time again · 4 days or more",
  restHint:"Colours are based on the exercises you have logged.",restEmpty:"You haven't logged anything yet, so everything is ready to train.",
  ago:d=>d==null?"Not trained yet":d===0?"Trained today":d===1?"Trained yesterday":`Trained ${d} days ago`,
  todayLbl:"Today's suggestion",todayOther:"Give me another",todayStart:"Start workout",
  todayRest:d=>d===Infinity?"Not trained yet":`Rested ${d} days`,todayFirst:"A good first workout",
  todayCalm:"Easy day: mobility",todayCalmSub:"Most of it was trained in the last few days",todayProg:"Next workout in your program",
  statTitle:"Your training",streakLbl:n=>n===1?"week in a row":"weeks in a row",monthLbl:m=>`workouts in ${m}`,
  topAreas:"Most trained, last 4 weeks",nLogged:n=>`${n} ${n===1?"exercise":"exercises"}`,
  goalOff:"Off",goalSet:"Set a weekly goal",goalN:n=>`Weekly goal: ${n} days`,
  goalProg:(a,g)=>`${Math.min(a,g)} of ${g} days done`,goalDone:"Weekly goal reached!",goalDays:n=>`${n} days`,
  // Timer
  timer:"Timer",timerHint:"Count down while you hold, stretch or rest.",startN:n=>`Start ${n} s`,
  restN:n=>`Rest ${n} s`,rest:"Rest",tmDone:"Done!",pause:"Pause",play:"Start",reset:"Restart"
 }
};

// Muskelgrupper som kroppskartan och övningarna använder.
const MUSCLES = {
 neck:{sv:"Nacke",en:"Neck"}, shoulders:{sv:"Axlar",en:"Shoulders"}, chest:{sv:"Bröst",en:"Chest"},
 biceps:{sv:"Biceps",en:"Biceps"}, triceps:{sv:"Triceps",en:"Triceps"}, forearms:{sv:"Underarmar",en:"Forearms"},
 abs:{sv:"Mage",en:"Abs"}, obliques:{sv:"Sneda magmuskler",en:"Obliques"}, hips:{sv:"Höfter",en:"Hips"},
 quads:{sv:"Framsida lår",en:"Quads"}, adductors:{sv:"Insida lår",en:"Inner thighs"}, calves:{sv:"Vader",en:"Calves"},
 traps:{sv:"Trapets",en:"Traps"}, upperback:{sv:"Övre rygg",en:"Upper back"}, lowerback:{sv:"Nedre rygg",en:"Lower back"},
 glutes:{sv:"Säte",en:"Glutes"}, hamstrings:{sv:"Baksida lår",en:"Hamstrings"}
};

// Utrustning man kan ha hemma. "icon" är namnet på ikonen i icons.js.
const EQUIP = {
 dumbbells:{sv:"Hantlar",en:"Dumbbells",icon:"strength"}, kettlebell:{sv:"Kettlebell",en:"Kettlebell",icon:"kettlebell"},
 band:{sv:"Gummiband (långt)",en:"Resistance band",icon:"band"}, miniband:{sv:"Miniband",en:"Mini band",icon:"miniband"},
 pullup:{sv:"Pull-up-stång",en:"Pull-up bar",icon:"pullup"}, bench:{sv:"Träningsbänk",en:"Bench",icon:"bench"},
 rope:{sv:"Hopprep",en:"Jump rope",icon:"rope"},
 roller:{sv:"Foam roller",en:"Foam roller",icon:"roller"}, chair:{sv:"Stol/pall",en:"Chair/step",icon:"chair"},
 ball:{sv:"Pilatesboll",en:"Exercise ball",icon:"ball"}, mat:{sv:"Yogamatta",en:"Yoga mat",icon:"mat"}
};

// Snabbval på Hem: [muskel, sida av kroppen, egen etikett].
const AREAS=[["chest","front"],["upperback","back"],["shoulders","front"],["biceps","front","armsLbl"],["abs","front"],["quads","front","legsLbl"],["glutes","back"],["lowerback","back"]];

// Muskelgrupper för dagens förslag och statistiken i Historik.
const GROUPS=[
 {id:"legs",sv:"Ben och säte",en:"Legs and glutes",m:["quads","glutes","hamstrings","hips","adductors","calves"]},
 {id:"back",sv:"Rygg",en:"Back",m:["upperback","lowerback","traps"]},
 {id:"chest",sv:"Bröst och axlar",en:"Chest and shoulders",m:["chest","shoulders"]},
 {id:"arms",sv:"Armar",en:"Arms",m:["biceps","triceps","forearms"]},
 {id:"core",sv:"Mage och bål",en:"Core",m:["abs","obliques"]}
];

// Färdiga pass på fliken Pass.
const BUILTIN=[
 {id:"b_full",sv:"Helkropp med hantlar",en:"Full body with dumbbells",items:["Goblet_Squat","Pushups","One-Arm_Dumbbell_Row","Stiff-Legged_Dumbbell_Deadlift","Dumbbell_Shoulder_Press","Plank"]},
 {id:"b_upper",sv:"Överkropp",en:"Upper body",items:["Pushups","Bent_Over_Two-Dumbbell_Row","Arnold_Dumbbell_Press","Dumbbell_Bicep_Curl","Standing_Dumbbell_Triceps_Extension","Side_Lateral_Raise"]},
 {id:"b_legs",sv:"Ben och säte",en:"Legs and glutes",items:["Dumbbell_Squat","Dumbbell_Lunges","Butt_Lift_Bridge","Stiff-Legged_Dumbbell_Deadlift","Standing_Dumbbell_Calf_Raise","x_wallsit"]},
 {id:"b_core",sv:"Bål och balans",en:"Core and balance",items:["Dead_Bug","Side_Bridge","x_birddog","Russian_Twist","x_singleleg","Kettlebell_One-Legged_Deadlift"]},
 {id:"b_mob",sv:"Rörlighet 10 min",en:"Mobility 10 min",items:["Cat_Stretch","Worlds_Greatest_Stretch","Kneeling_Hip_Flexor","Hamstring_Stretch","Shoulder_Stretch","Childs_Pose"]}
];

// Program med dagar som roterar. Varje rad i "items" är en lista med alternativ:
// den första övningen som passar användarens utrustning väljs.
// theme: färger för kort, rubrik och dagar (c = bakgrund, pc = accent, pcl = accent i mörkt läge, dk = knapptext).
const PROGS={fem:{sv:"Feminin form",en:"Feminine shape",
 tag:{sv:"Säte · höfter · midja · hållning",en:"Glutes · hips · waist · posture"},
 intro:{sv:"Ett program för rundare säte, starka höfter, en stadig midja och en mjuk, rak hållning. Tre pass som du roterar mellan, i din egen takt.",
  en:"A program for rounder glutes, strong hips, a stable waist and a soft, upright posture. Three workouts you rotate between, at your own pace."},
 tips:{sv:["Kör A och B två gånger var i veckan, och C däremellan eller som uppvärmning.","Säte och höfter får mest fokus: 3–4 set med 10–15 reps, där de sista repsen känns tunga.","Bålen tränas för stadga och hållning med lugna övningar, utan tung vikt.","Överkroppen hålls lätt, för hållningens skull snarare än för att bygga breda axlar.","Öka lite i taget: en rep, ett set eller några kilo åt gången."],
  en:["Do A and B twice a week each, and C in between or as a warm-up.","Glutes and hips get the most focus: 3–4 sets of 10–15 reps where the last reps feel hard.","The core is trained for stability and posture with calm exercises, no heavy weights.","The upper body stays light, for posture rather than building broad shoulders.","Progress a little at a time: one rep, one set or a few kilos at a time."]},
 days:[
  {k:"A",sv:"Säte och höfter",en:"Glutes and hips",items:[["Barbell_Hip_Thrust"],["Plie_Dumbbell_Squat","Bodyweight_Squat"],["Dumbbell_Rear_Lunge","Bodyweight_Walking_Lunge"],["x_clam"],["x_sideraise"],["Glute_Kickback","Leg_Lift"]]},
  {k:"B",sv:"Ben och midja",en:"Legs and waist",items:[["Stiff-Legged_Dumbbell_Deadlift","Single_Leg_Glute_Bridge"],["x_curtsy"],["Split_Squat_with_Dumbbells","Dumbbell_Lunges","Bodyweight_Walking_Lunge"],["Single_Leg_Glute_Bridge","Butt_Lift_Bridge"],["Stomach_Vacuum"],["Dead_Bug"]]},
  {k:"C",sv:"Hållning och rörlighet",en:"Posture and mobility",items:[["x_wallangel"],["Reverse_Flyes","Band_Pull_Apart","x_birddog"],["x_birddog"],["Kneeling_Hip_Flexor"],["Ankle_On_The_Knee"],["Standing_Hip_Circles"],["Cat_Stretch"]]}
 ],
 theme:{c:["#0ea5e9","#8b5cf6","#db2777","#f43f5e"],pc:"#db2777",pcl:"#f472b6",dk:"#be185d",blob:["#f9a8d4","#7dd3fc"],
  days:{A:["#f472b6","#e11d48"],B:["#a855f7","#db2777"],C:["#0ea5e9","#7c3aed"]}}},

grund:{sv:"Stark grund",en:"Strong foundation",
 tag:{sv:"Helkropp · styrka · för nybörjare",en:"Full body · strength · for beginners"},
 intro:{sv:"Ett helkroppsprogram för dig som vill bli starkare överlag. Tre pass med knäböj, press, rodd och bål som du roterar mellan. En bra start om du är ny eller börjar om.",
  en:"A full-body program for getting stronger all round. Three workouts with squats, presses, rows and core that you rotate between. A good start if you are new or starting over."},
 tips:{sv:["Kör tre pass i veckan, A, B och C i tur och ordning, med en vilodag emellan.","Börja med 2–3 set på 8–12 reps. Välj en vikt där de sista repsen känns tunga men tekniken håller.","Logga reps (och vikt om du vill). Klarar du samma siffror två gånger föreslår appen nästa steg.","Hellre lugna, kontrollerade rörelser än tung vikt. Andas ut när det är som tyngst."],
  en:["Do three workouts a week, A, B and C in turn, with a rest day in between.","Start with 2–3 sets of 8–12 reps. Pick a weight where the last reps feel hard but your form holds.","Log reps (and weight if you like). When you hit the same numbers twice, the app suggests the next step.","Slow, controlled moves beat heavy weights. Breathe out on the hardest part."]},
 days:[
  {k:"A",sv:"Ben och press",en:"Legs and press",items:[["Goblet_Squat","Dumbbell_Squat","Bodyweight_Squat"],["Pushups","Incline_Push-Up"],["One-Arm_Dumbbell_Row","Superman"],["Stiff-Legged_Dumbbell_Deadlift","Butt_Lift_Bridge"],["Dumbbell_Shoulder_Press","Arnold_Dumbbell_Press","Push_Up_to_Side_Plank"],["Plank"]]},
  {k:"B",sv:"Utfall och rodd",en:"Lunges and row",items:[["Dumbbell_Lunges","Bodyweight_Walking_Lunge"],["Alternating_Floor_Press","Push-Up_Wide"],["Bent_Over_Two-Dumbbell_Row","Superman"],["Butt_Lift_Bridge"],["Side_Lateral_Raise","Front_Dumbbell_Raise"],["Dead_Bug"]]},
  {k:"C",sv:"Ett ben i taget och armar",en:"Single leg and arms",items:[["Split_Squat_with_Dumbbells","Dumbbell_Rear_Lunge","x_curtsy"],["Push-Up_Wide","Pushups"],["Reverse_Flyes","x_wallangel"],["Kettlebell_One-Legged_Deadlift","Single_Leg_Glute_Bridge"],["Dumbbell_Bicep_Curl","Hammer_Curls"],["Standing_Dumbbell_Triceps_Extension","Bench_Dips"],["Side_Bridge"]]}
 ],
 theme:{c:["#059669","#0d9488","#0e7490","#155e75"],pc:"#0f766e",pcl:"#34d399",dk:"#047857",blob:["#6ee7b7","#67e8f9"],
  days:{A:["#10b981","#047857"],B:["#14b8a6","#0f766e"],C:["#06b6d4","#0e7490"]}}},

over:{sv:"Stark överkropp",en:"Strong upper body",
 tag:{sv:"Hantlar · axlar · bröst · rygg · armar",en:"Dumbbells · shoulders · chest · back · arms"},
 intro:{sv:"Starkare axlar, bröst, rygg och armar med bara hantlar och golvet. Tre pass med olika fokus som du roterar mellan.",
  en:"Stronger shoulders, chest, back and arms with just dumbbells and the floor. Three workouts with different focus that you rotate between."},
 tips:{sv:["Kör A, B och C i tur och ordning, två eller tre pass i veckan. Lägg gärna till ett benpass från Stark grund.","3 set på 8–12 reps passar de flesta övningar. Lyft och sänk lugnt, utan att rycka.","Ryggen behöver lika mycket träning som bröstet. Det ger bättre hållning och skonar axlarna.","Känns axlarna stela? Värm upp med armcirklar, eller kör ett pass från Rörlig kropp först."],
  en:["Do A, B and C in turn, two or three workouts a week. Add a leg workout from Strong foundation if you like.","3 sets of 8–12 reps suits most exercises. Lift and lower calmly, without jerking.","Your back needs as much work as your chest. It improves posture and protects your shoulders.","Stiff shoulders? Warm up with arm circles, or do a Flexible body workout first."]},
 days:[
  {k:"A",sv:"Bröst och axlar",en:"Chest and shoulders",items:[["Pushups","Incline_Push-Up"],["Dumbbell_Shoulder_Press","Arnold_Dumbbell_Press"],["Dumbbell_Flyes","Push-Up_Wide"],["Side_Lateral_Raise"],["Close-Grip_Dumbbell_Press","Push-Ups_-_Close_Triceps_Position"],["Push_Up_to_Side_Plank","Plank"]]},
  {k:"B",sv:"Rygg och biceps",en:"Back and biceps",items:[["One-Arm_Dumbbell_Row","Superman"],["Bent_Over_Two-Dumbbell_Row"],["Bent-Arm_Dumbbell_Pullover"],["Reverse_Flyes","x_wallangel"],["Dumbbell_Bicep_Curl"],["Hammer_Curls"],["Dumbbell_Shrug"]]},
  {k:"C",sv:"Axlar och triceps",en:"Shoulders and triceps",items:[["Arnold_Dumbbell_Press","Dumbbell_Shoulder_Press","Pushups"],["Front_Dumbbell_Raise"],["Standing_Dumbbell_Upright_Row"],["External_Rotation"],["Tricep_Dumbbell_Kickback","Bench_Dips"],["Standing_Dumbbell_Triceps_Extension","Push-Ups_-_Close_Triceps_Position"],["Zottman_Curl","Concentration_Curls"]]}
 ],
 theme:{c:["#0284c7","#2563eb","#4338ca","#312e81"],pc:"#2563eb",pcl:"#60a5fa",dk:"#1d4ed8",blob:["#93c5fd","#a5b4fc"],
  days:{A:["#0ea5e9","#1d4ed8"],B:["#6366f1","#312e81"],C:["#3b82f6","#4338ca"]}}},

rorlig:{sv:"Rörlig kropp",en:"Flexible body",
 tag:{sv:"Rörlighet · smidighet · stretch",en:"Mobility · flexibility · stretching"},
 intro:{sv:"Lugna pass som gör höfter, rygg och axlar smidigare. Passar på vilodagar, efter ett styrkepass eller när kroppen känns stel. Ingen utrustning behövs.",
  en:"Calm workouts that loosen up hips, back and shoulders. Good on rest days, after a strength workout or when your body feels stiff. No equipment needed."},
 tips:{sv:["Håll varje stretch i 30–45 sekunder och andas lugnt. Timern i passet hjälper dig.","Det ska kännas som en tydlig dragning, aldrig smärta. Backa lite om det gör ont.","Kör gärna ett pass varje dag. Kort och ofta ger mer än långt och sällan.","Rörliga övningar som höftcirklar passar bra som uppvärmning före ett styrkepass."],
  en:["Hold each stretch for 30–45 seconds and breathe calmly. The workout timer helps you.","It should feel like a clear stretch, never pain. Ease off a little if it hurts.","Feel free to do a workout every day. Short and often beats long and rare.","Moving exercises like hip circles work well as a warm-up before strength training."]},
 days:[
  {k:"A",sv:"Höfter och ben",en:"Hips and legs",items:[["Standing_Hip_Circles"],["Worlds_Greatest_Stretch"],["Kneeling_Hip_Flexor","Standing_Hip_Flexors"],["Runners_Stretch","Hamstring_Stretch"],["Side_Lying_Groin_Stretch","Adductor_Groin"],["Ankle_On_The_Knee"],["Calf_Stretch_Hands_Against_Wall"]]},
  {k:"B",sv:"Rygg och axlar",en:"Back and shoulders",items:[["Cat_Stretch"],["x_wallangel"],["Spinal_Stretch"],["Upper_Back_Stretch","Middle_Back_Stretch"],["Chest_And_Front_Of_Shoulder_Stretch"],["Shoulder_Circles","Arm_Circles"],["Childs_Pose"]]},
  {k:"C",sv:"Hela kroppen",en:"Whole body",items:[["Inchworm"],["Sit_Squats"],["Dynamic_Chest_Stretch"],["Standing_Lateral_Stretch"],["90_90_Hamstring","Seated_Floor_Hamstring_Stretch"],["On_Your_Side_Quad_Stretch","Quad_Stretch"],["x_neckroll","Side_Neck_Stretch"]]}
 ],
 theme:{c:["#9333ea","#7c3aed","#6d28d9","#4c1d95"],pc:"#7c3aed",pcl:"#c084fc",dk:"#6d28d9",blob:["#e9d5ff","#f0abfc"],
  days:{A:["#c084fc","#7e22ce"],B:["#a78bfa","#5b21b6"],C:["#e879f9","#7c3aed"]}}},

puls:{sv:"Puls hemma",en:"Cardio at home",
 tag:{sv:"Kondition · intervaller · utan utrustning",en:"Cardio · intervals · no equipment"},
 intro:{sv:"Korta intervallpass som får upp pulsen hemma i vardagsrummet. Inga redskap, lite golvyta och timern räcker. Orkar du mer kan du köra listan en gång till.",
  en:"Short interval workouts that get your heart rate up at home. No gear, a bit of floor space and the timer is all you need. If you have more in you, go through the list again."},
 tips:{sv:["Jobba 30–40 sekunder per övning och vila 20–30 sekunder emellan. Använd timern och vilaknappen.","Värm upp några minuter först, till exempel med jumping jacks i lugnt tempo.","Hopp kan bytas mot steg: kliv ut åt sidan i stället för att hoppa, och gör knäböj utan hopp.","Du ska bli andfådd men kunna säga några ord. Bygg upp tiden innan du ökar tempot."],
  en:["Work 30–40 seconds per exercise and rest 20–30 seconds in between. Use the timer and the rest button.","Warm up for a few minutes first, for example with easy jumping jacks.","Jumps can be swapped for steps: step out to the side instead of jumping, and squat without the jump.","You should get out of breath but still manage a few words. Build up the time before you add speed."]},
 days:[
  {k:"A",sv:"Kom igång",en:"Get going",items:[["x_jacks"],["Bodyweight_Squat"],["Mountain_Climbers"],["Fast_Skipping"],["Pushups","Incline_Push-Up"],["Star_Jump"]]},
  {k:"B",sv:"Hopp och styrka",en:"Jumps and strength",items:[["x_burpee"],["Split_Jump","Bodyweight_Walking_Lunge"],["Single_Leg_Butt_Kick"],["Mountain_Climbers"],["Freehand_Jump_Squat","Bodyweight_Squat"],["Plank"]]},
  {k:"C",sv:"Hela kroppen",en:"Whole body",items:[["Knee_Tuck_Jump","Star_Jump"],["x_jacks"],["Bodyweight_Walking_Lunge"],["Spider_Crawl"],["Fast_Skipping","Star_Jump"],["Flutter_Kicks"]]}
 ],
 theme:{c:["#ea580c","#dc2626","#be123c","#9f1239"],pc:"#dc2626",pcl:"#fb923c",dk:"#c2410c",blob:["#fde68a","#fda4af"],
  days:{A:["#f97316","#c2410c"],B:["#f97316","#dc2626"],C:["#fb7185","#be123c"]}}},

yoga:{sv:"Yoga för alla",en:"Yoga for everyone",
 tag:{sv:"Yoga · andning · balans · rörlighet",en:"Yoga · breathing · balance · mobility"},
 intro:{sv:"Tre lugna yogapass: ett för morgonen, ett som gör dig stark och stadig och ett för kvällen. Du håller varje ställning några andetag och rör dig i din egen takt.",
  en:"Three calm yoga workouts: one for the morning, one that makes you strong and steady, and one for the evening. You hold each pose for a few breaths and move at your own pace."},
 tips:{sv:["Håll varje ställning i 5–8 lugna andetag, ungefär 30 sekunder. Gör båda sidorna där det behövs.","Andas in och ut genom näsan. Blir andningen stressad, gå lite ur ställningen.","Kör A på morgonen, B när du vill bli stark och stadig och C på kvällen för att varva ner.","Har du ingen yogamatta får du andra övningar i stället för de på golvet. Bocka i Yogamatta under Utrustning när du har en."],
  en:["Hold each pose for 5–8 calm breaths, about 30 seconds. Do both sides where needed.","Breathe in and out through your nose. If your breathing gets stressed, ease out of the pose a little.","Do A in the morning, B when you want to feel strong and steady, and C in the evening to wind down.","No yoga mat? You get other exercises instead of the floor poses. Tick Yoga mat under Equipment when you have one."]},
 days:[
  {k:"A",sv:"Morgonyoga",en:"Morning yoga",items:[["Cat_Stretch"],["x_downdog","Inchworm"],["x_lowlunge","Kneeling_Hip_Flexor"],["x_warrior1"],["x_fold"],["Childs_Pose"]]},
  {k:"B",sv:"Stark och stadig",en:"Strong and steady",items:[["x_chair"],["x_warrior2"],["x_triangle"],["x_tree"],["x_boat","Dead_Bug"],["x_cobra","Superman"],["Childs_Pose"]]},
  {k:"C",sv:"Kvällsyoga",en:"Evening yoga",items:[["Cat_Stretch"],["x_butterfly","Adductor_Groin"],["x_pigeon","Ankle_On_The_Knee"],["x_happybaby","Hug_Knees_To_Chest"],["x_twist","Knee_Across_The_Body"],["Childs_Pose"]]}
 ],
 theme:{c:["#d97706","#db2777","#9333ea","#6d28d9"],pc:"#9333ea",pcl:"#d8b4fe",dk:"#7e22ce",blob:["#fde68a","#f9a8d4"],
  days:{A:["#fb923c","#db2777"],B:["#f472b6","#9333ea"],C:["#a78bfa","#6d28d9"]}}}
};

// Övningar som är statiska (hållas still) och får 30 s på timern.
const HOLD=new Set(["Stomach_Vacuum","Plank","Side_Bridge","x_wallsit","x_singleleg","Downward_Facing_Balance"]);

// Sökord: extra ord som gör att en övning hittas, per språk.
const EQSYN={sv:{dumbbells:"hantel hantlar vikt vikter",kettlebell:"kettlebell",band:"gummiband motståndsband",miniband:"miniband gummiband",pullup:"pull-up chins stång räcke",bench:"bänk",rope:"hopprep",roller:"foam roller rulle massage",chair:"stol pall",ball:"boll pilatesboll gymboll",mat:"yogamatta matta träningsmatta"},
 en:{dumbbells:"dumbbell weights",kettlebell:"kettlebell",band:"band resistance",miniband:"mini band",pullup:"pull-up chin-up bar",bench:"bench",rope:"jump rope",roller:"foam roller massage",chair:"chair step",ball:"exercise ball swiss",mat:"yoga mat exercise mat"}};
const TYSYN={sv:{strength:"styrka",mobility:"rörlighet stretch stretcha smidighet",balance:"balans",cardio:"kondition kondis puls flås",yoga:"yoga yogaställning asana"},
 en:{strength:"strength",mobility:"mobility stretch stretching flexibility",balance:"balance",cardio:"cardio conditioning",yoga:"yoga pose asana"}};
const MSYN={sv:{biceps:"arm armar",triceps:"arm armar",forearms:"arm armar grepp",quads:"ben lår",hamstrings:"ben lår",calves:"ben",adductors:"ben lår",glutes:"rumpa rumpan skinkor",abs:"mage magen bål",obliques:"mage magen bål midja",lowerback:"rygg",upperback:"rygg",traps:"rygg nacke axlar",shoulders:"axel axlar",chest:"bröst bröstet",neck:"nacke hals",hips:"höft höfter"},
 en:{biceps:"arm arms",triceps:"arm arms",forearms:"arm arms grip",quads:"legs leg thigh",hamstrings:"legs leg thigh",calves:"legs leg",adductors:"legs leg thigh",glutes:"butt glute",abs:"core stomach",obliques:"core waist",lowerback:"back",upperback:"back",traps:"back neck",shoulders:"shoulder",chest:"chest",neck:"neck",hips:"hip"}};
