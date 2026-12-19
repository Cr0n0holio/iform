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
  type:{strength:"Styrka",mobility:"Rörlighet",balance:"Balans",cardio:"Kondition"},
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
  progTotal:n=>`${n} pass klara totalt`,
  // Set och utveckling
  setAdd:"Lägg till set",sameSets:"Samma set som förra",reps:"Reps",kg:"Kg",sec:"Sek",toSec:"Räkna i sekunder i stället",
  toReps:"Räkna i reps i stället",setDel:"Ta bort set",progTitle:"Din utveckling",pb:"Personbästa",pbNew:"Nytt personbästa!",
  pbNewN:n=>n===1?"Nytt personbästa!":`Nytt personbästa i ${n} övningar!`,or:"eller",
  tryMore:(a,b)=>`Du har gjort ${a} två gånger i rad. Prova ${b} nästa gång.`,
  chartKg:"Tyngsta vikt varje gång",chartReps:"Flest reps i ett set varje gång",chartSec:"Längsta tid varje gång",
  logSettings:"Loggning",showKg:"Visa fält för vikt (kg)",
  showKgSub:"Stäng av om du bara vill logga reps. Vikten syns då inte någonstans i appen, men det du redan har skrivit finns kvar.",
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
  type:{strength:"Strength",mobility:"Mobility",balance:"Balance",cardio:"Cardio"},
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
  // Set och utveckling
  setAdd:"Add set",sameSets:"Same sets as last time",reps:"Reps",kg:"Kg",sec:"Sec",toSec:"Count seconds instead",
  toReps:"Count reps instead",setDel:"Remove set",progTitle:"Your progress",pb:"Personal best",pbNew:"New personal best!",
  pbNewN:n=>n===1?"New personal best!":`New personal best in ${n} exercises!`,or:"or",
  tryMore:(a,b)=>`You've done ${a} twice in a row. Try ${b} next time.`,
  chartKg:"Heaviest weight each time",chartReps:"Most reps in one set each time",chartSec:"Longest time each time",
  logSettings:"Logging",showKg:"Show weight fields (kg)",
  showKgSub:"Turn off to log reps only. Weight is then hidden everywhere in the app, but what you already entered is kept.",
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
 ball:{sv:"Pilatesboll",en:"Exercise ball",icon:"ball"}
};

// Snabbval på Hem: [muskel, sida av kroppen, egen etikett].
const AREAS=[["chest","front"],["upperback","back"],["shoulders","front"],["biceps","front","armsLbl"],["abs","front"],["quads","front","legsLbl"],["glutes","back"],["lowerback","back"]];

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
 ]}};

// Övningar som är statiska (hållas still) och får 30 s på timern.
const HOLD=new Set(["Stomach_Vacuum","Plank","Side_Bridge","x_wallsit","x_singleleg","Downward_Facing_Balance"]);

// Sökord: extra ord som gör att en övning hittas, per språk.
const EQSYN={sv:{dumbbells:"hantel hantlar vikt vikter",kettlebell:"kettlebell",band:"gummiband motståndsband",miniband:"miniband gummiband",pullup:"pull-up chins stång räcke",bench:"bänk",rope:"hopprep",roller:"foam roller rulle massage",chair:"stol pall",ball:"boll pilatesboll gymboll"},
 en:{dumbbells:"dumbbell weights",kettlebell:"kettlebell",band:"band resistance",miniband:"mini band",pullup:"pull-up chin-up bar",bench:"bench",rope:"jump rope",roller:"foam roller massage",chair:"chair step",ball:"exercise ball swiss"}};
const TYSYN={sv:{strength:"styrka",mobility:"rörlighet stretch stretcha smidighet yoga",balance:"balans",cardio:"kondition kondis puls flås"},
 en:{strength:"strength",mobility:"mobility stretch stretching flexibility yoga",balance:"balance",cardio:"cardio conditioning"}};
const MSYN={sv:{biceps:"arm armar",triceps:"arm armar",forearms:"arm armar grepp",quads:"ben lår",hamstrings:"ben lår",calves:"ben",adductors:"ben lår",glutes:"rumpa rumpan skinkor",abs:"mage magen bål",obliques:"mage magen bål midja",lowerback:"rygg",upperback:"rygg",traps:"rygg nacke axlar",shoulders:"axel axlar",chest:"bröst bröstet",neck:"nacke hals",hips:"höft höfter"},
 en:{biceps:"arm arms",triceps:"arm arms",forearms:"arm arms grip",quads:"legs leg thigh",hamstrings:"legs leg thigh",calves:"legs leg",adductors:"legs leg thigh",glutes:"butt glute",abs:"core stomach",obliques:"core waist",lowerback:"back",upperback:"back",traps:"back neck",shoulders:"shoulder",chest:"chest",neck:"neck",hips:"hip"}};
