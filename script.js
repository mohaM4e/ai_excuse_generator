// AI Excuse Generator - script.js
// started this project because i needed excuses lol

const excuses = {

  school: [
    "My homework file got corrupted right after I finished it.",
    "I submitted it but the upload bar hit 99% and just stayed there.",
    "My printer ran out of ink on the last page so I printed nothing.",
    "The school wifi blocked the assignment submission portal again.",
    "I saved it to the wrong Google account and I can't remember the password.",
    "My dog ate my chromebook charger so it died before I could finish.",
    "I finished the essay but accidentally emailed it to myself instead of you.",
    "My alarm went off but my brain declined the request.",
    "The group chat gave me incorrect confidence that it was due tomorrow.",
    "I accidentally printed the wrong version at 2 AM.",
    "I had the tab open all night but the browser crashed and took everything.",
    "My homework disappeared after I renamed the file.",
    "I typed the whole thing on my phone and autocorrect destroyed it.",
    "My sister was doing her homework on the same laptop and deleted mine.",
    "I couldn't concentrate because the neighbors were arguing in a language I kept trying to translate.",
    "I thought I emailed it but I just drafted it and never sent it.",
    "The assignment portal logged me out mid-submission.",
    "I read the instructions wrong and did the entire wrong chapter.",
    "I was going to do it but then I found out there was a three-hour documentary about it.",
    "My notes app decided to sync incorrectly and deleted everything.",
    "I left my backpack on the bus and the bus is somewhere.",
    "I did the homework but I wrote it on paper and now I can't read my own handwriting.",
    "My study group convinced me they had all the answers and they were wrong.",
    "The textbook I needed was checked out and the digital version requires a subscription.",
    "I accidentally submitted a blank document and didn't notice until right now.",
    "My computer decided 11 PM was a great time to install updates.",
    "I finished it but I saved it in a folder I cannot currently locate.",
    "I was using an online calculator and the website went down.",
    "I read the due date as the 14th but it was the 4th.",
    "My headphones broke mid-lecture so I missed the last twenty minutes.",
    "I studied the wrong chapters because the syllabus had a typo.",
    "I thought the class was at 10 but it's at 9 and I learned that just now.",
    "My phone died and my alarm was on my phone.",
    "I couldn't find the worksheet because it was in the folder I labeled Misc.",
    "I did the reading but I retained approximately zero of it.",
    "My internet went out exactly when the online quiz started.",
    "I borrowed a pencil but the pencil broke and I never recovered emotionally.",
    "The essay prompt confused me and I spent three hours confused instead of writing.",
    "I left my notes at home, which is where I also left my motivation.",
    "I finished the project but I forgot to put my name on it and it got lost.",
    "My calculator battery died during the test and I didn't have a backup.",
    "The school library was closed when I needed it most.",
    "I wrote the whole assignment in a tab that I closed without saving.",
    "My group members each thought someone else was doing the introduction.",
    "I looked up the topic and fell into a Wikipedia rabbit hole for four hours.",
    "I was doing the homework and I realized I fundamentally misunderstood the concept.",
    "My desk lamp burned out and I couldn't see my notes.",
    "The study guide I made was based on the wrong exam.",
    "I tried to print at school but the queue was 47 jobs long.",
    "My memory stick stopped working and that's where the file was.",
    "I stayed up until 3 AM doing it and when I woke up I had no memory of finishing.",
    "I answered every question but skipped the front page by accident.",
    "I started the essay and then realized I had no opinion on the topic.",
    "The book I needed was only available at a library two towns over.",
    "My internet stopped cooperating emotionally.",
    "I completed the lab report but spilled water on it and it became illegible.",
    "I was absent the day the instructions were given and nobody told me.",
    "I did it but I left it in my locker and my locker combination stopped working.",
    "I finished the worksheet but the dog chewed the corner with all my answers.",
    "I thought the assignment was optional because of how it was worded.",
    "My school email marked the assignment notification as spam.",
    "I was going to do it this morning but the bus came eight minutes early.",
    "The PDF wouldn't open on my computer and I spent the whole time troubleshooting.",
    "I wrote the answers in pencil and now they're completely faded.",
    "I forgot my glasses and couldn't read the board the entire class.",
    "I thought I had a free period but it got moved without anyone telling me.",
    "My backpack zipper broke and everything including the homework fell out.",
    "I missed the bus and had to walk and by the time I got here I forgot everything.",
    "I did the homework during lunch but then ate lunch on top of it.",
    "I studied so hard I got confused and started writing the wrong subject.",
    "My pencil case exploded in my bag and I was dealing with that.",
    "I borrowed the textbook and the person I borrowed it from wanted it back.",
    "I thought we had a sub today and assumed subs don't collect homework.",
    "The assignment was posted at midnight and I was asleep like a responsible person.",
    "I worked on it for two hours and then realized I was in the wrong document.",
    "I submitted it from my tablet but the file format didn't upload correctly.",
    "My brain scheduled a mandatory shutdown at 9 PM and I could not override it.",
    "I wrote it all out and then the pen exploded.",
    "I had everything ready but my folder ripped and the papers went everywhere.",
    "I answered all the odd-numbered questions and apparently it was even-numbered.",
    "I was so sure I did this homework that I can only conclude I did it in a dream.",
    "The assignment description said to bring it or submit online and I did neither.",
    "I lost the homework but I know exactly what I wrote so I can just rewrite it.",
    "I completed it but my printer printed it in a font no one can read.",
    "I spent so long on the title page that I ran out of time for the actual work.",
    "I forgot it at home and home is currently very far away.",
    "I did the assignment but the stapler ate it.",
    "I thought Tuesday was tomorrow but it was today.",
    "My notes from class were on my phone and my phone screen cracked.",
    "I was going to email it but I got distracted reading about the topic itself.",
    "I finished the test early and then second-guessed every answer.",
    "I listened to the lecture at 1.5x speed and missed all the important parts.",
    "I had a really solid plan for doing the homework that I did not execute.",
    "I submitted it on the wrong assignment slot and the right one shows blank.",
    "I did it on paper because the site was down and now the site is back but I have paper.",
    "I thought the review was optional and now I understand that it was not.",
    "I was multitasking and accidentally closed the homework tab.",
    "I read the chapter summary instead of the chapter and the questions were specific.",
    "The collaborative doc had seventeen people editing it and my part disappeared.",
    "I lost my train of thought in the middle and never found it again.",
  ],

  parents: [
    "I cleaned my room but then I needed something from it.",
    "I was going to do the dishes but then you used more dishes.",
    "I took the trash out but the can was already full again by the time I got back.",
    "I did feed the dog, I just can't prove it.",
    "My phone was in my room, not glued to my hand.",
    "I was just resting my eyes for a second and that was apparently three hours.",
    "I didn't hear you calling me because the music wasn't even that loud.",
    "I was going to call you back but I forgot that I forgot.",
    "I cleaned the bathroom but only the parts you can see.",
    "I told you about the permission slip, you just don't remember.",
    "I wasn't arguing, I was explaining why I'm right.",
    "I meant to be home by curfew but time moved faster than expected.",
    "I did my chores but they look the same because I did them correctly.",
    "I turned off the light, someone else must have turned it back on.",
    "I wasn't on my phone, the phone was just in my hand while I thought.",
    "I made my bed but then I needed a nap.",
    "I ate everything on my plate in spirit.",
    "I was awake, I was just resting with my eyes closed.",
    "I'm not slamming doors, they're just easier to close quickly.",
    "I said I'd do it later and it is still technically later.",
    "I tried to wake up early but my bed had other plans.",
    "The kitchen was clean when I left it.",
    "I put the milk back in the fridge, mostly.",
    "I was going to fold the laundry but then it was still warm and warm laundry is comfortable.",
    "I didn't lose the remote, I just haven't found it yet.",
    "I took a shower, I just didn't wash my hair.",
    "I set an alarm but it rang at a very inconvenient time.",
    "I was doing my homework and I got hungry and I forgot to go back.",
    "I emptied the dishwasher but I ran out of places to put things.",
    "I didn't say anything, you misheard me.",
    "I told my sibling to do it and they looked at me.",
    "I was only on my phone because I was looking something up.",
    "I walked the dog but not very far because it was cold.",
    "I meant to lock the door but my hands were full.",
    "I didn't eat the leftovers, someone moved them.",
    "I'm not being dramatic, this is just how I naturally communicate.",
    "I finished the chore but then the chore got undone by external forces.",
    "I was going to apologize but then I got distracted.",
    "I said goodnight, you just didn't hear it.",
    "I did take out the recycling. The recycling bin must have put itself back.",
    "I wasn't being rude, I was being efficient.",
    "I hung up my jacket but the hook was already full.",
    "I turned down the volume significantly.",
    "I tried to explain but the explanation came out wrong.",
    "I was planning to go to sleep but then I had thoughts.",
    "I was looking for my shoes, not lying on the couch.",
    "I did study, just not the subject you were thinking of.",
    "I forgot to text because I was thinking about texting you.",
    "I wasn't ignoring you, I was processing what you said.",
    "I did check if anyone needed anything, nobody responded.",
    "I cleaned my side of the room.",
    "I put the scissors back, just not in the exact place.",
    "I wasn't complaining, I was offering feedback.",
    "I did ask before I took it, you were asleep.",
    "I bought groceries, just not the ones on the list.",
    "I'm not making excuses, I'm providing context.",
    "I turned it off when you asked, before you asked wasn't specified.",
    "I put the dishes in the sink which is basically done.",
    "I set the table, nobody told me where things go specifically.",
    "I wasn't late, the clock in the car is wrong.",
    "I did wipe the counter, then I put my cup down.",
    "I wasn't yelling, I was speaking with clarity.",
    "I did my homework, just not the part that was due.",
    "I watered the plant, the plant just doesn't look like it.",
    "I turned off the lights in the rooms I was using.",
    "I came home by curfew, your clock is running fast.",
    "I ate breakfast, I just had it at lunchtime.",
    "I tried to cook but the smoke alarm disagreed.",
    "I was going to vacuum but the vacuum needed to be charged.",
    "I told my sibling we needed to share and they did not agree.",
    "I sent the email but I might have used the wrong account.",
    "I didn't spend that much, relatively speaking.",
    "I was going to call the dentist but I wanted to wait until I was ready.",
    "I remembered the appointment, just not on the day of the appointment.",
    "I closed the garage, maybe the wind reopened it.",
    "I asked before buying it and you sort of didn't say no.",
    "I did lock my bike, to the other bike.",
    "I came home immediately after, with a stop or two in between.",
    "I wasn't on my phone at dinner, I was looking at a photo.",
    "I muted the TV, it just doesn't look muted.",
    "I ate dinner, just before you called me down for it.",
    "I was going to take a shower before bed but bed won.",
    "I returned the thing I borrowed, just not to the exact spot.",
    "I cleaned out my backpack, I just put everything back in it.",
    "I woke up with enough time, just not enough time to get ready.",
    "I said I was sorry, you weren't listening.",
    "I did exercise today, I walked to the fridge several times.",
    "I finished the homework right before class, which still counts.",
    "I swept the floor but I think the dust came back.",
    "I didn't break it, it stopped working while I was using it.",
    "I'm awake, this is just what awake looks like on me.",
    "I put my dishes in the sink, rinsing is its own step.",
    "I told them to be quiet and they were for a second.",
    "I was going to take the bins in, they looked fine outside.",
    "I came downstairs at some point, you were in another room.",
    "I didn't forget, I deprioritized temporarily.",
    "I tidied up, things just tend to migrate back.",
    "I went to sleep at a reasonable time, I just woke up at an unreasonable time.",
    "I answered when you called, just not the first three times.",
    "I answered, you asked while I was mid-thought.",
  ],

  other: [
    "My GPS told me to turn and I trusted it completely.",
    "I was going to reply but I needed to think about it and I'm still thinking.",
    "The traffic was not moving in any direction for reasons unclear to all parties.",
    "I was going to show up but I made the mistake of sitting down first.",
    "My calendar notification went off but I swiped it away by reflex.",
    "I meant to set a reminder and the act of thinking about it felt like enough.",
    "My phone autocorrected the address and I drove somewhere else.",
    "I was ready to leave at a reasonable hour and then I wasn't.",
    "The queue was longer than the estimated time and I stayed anyway.",
    "I started getting ready and then got distracted by getting ready.",
    "I planned everything the night before and the night before had no consequences.",
    "I set two alarms and slept through both of them comfortably.",
    "My keys were in my hand when I locked the door and somehow we are here.",
    "I was on time for the time I thought it was.",
    "My phone battery died at the worst mathematically possible moment.",
    "I didn't read the confirmation email fully and some parts were important.",
    "I was going to cancel earlier but I kept thinking maybe I would make it.",
    "I confused the date with the date of something else entirely.",
    "I packed everything except the one thing I needed.",
    "I wrote it on a sticky note and the sticky note un-stuck itself.",
    "My internet slowed down during the part that required fast internet.",
    "I was almost ready when I discovered an issue that required solving.",
    "I checked the time on a clock that was wrong.",
    "I ordered it online but the delivery window was a six-hour range.",
    "I replied to the wrong group chat and nobody told me until now.",
    "The app said one thing and reality said another.",
    "I thought I had gas and the car did not agree.",
    "I was running early and decided to do one more thing.",
    "The elevator was out and the stairs were a surprise.",
    "I had everything organized until I reorganized it.",
    "I thought I pressed send but I pressed save draft.",
    "I was going to call but I kept putting it off until calling felt too formal.",
    "I updated my phone and it moved all the apps.",
    "The meeting link expired and generating a new one was a whole process.",
    "I printed the wrong document and didn't check before leaving.",
    "I misread my own handwriting and showed up at the wrong time.",
    "I left with plenty of time but the route had other plans.",
    "I charged my phone overnight but the cable wasn't plugged in all the way.",
    "I looked it up and got three different answers so I picked one.",
    "I showed up on time but to the wrong location on the same street.",
    "The appointment was in my old calendar app, not the new one.",
    "I confirmed but then circumstances altered plans.",
    "I downloaded the form, filled it out, and could not find the submit button.",
    "I was going to handle it and then other things needed handling first.",
    "I got distracted reading reviews before making a five-second decision.",
    "I thought it was tomorrow and tomorrow agreed with me until today.",
    "The checkout process had eight steps more than I was prepared for.",
    "I refreshed the page and lost everything I typed.",
    "I looked at the clock and misread the time.",
    "I was five minutes away for about thirty minutes.",
    "I thought I cancelled it but I cancelled the confirmation of the cancellation.",
    "My headphones were connected to the wrong device and I didn't notice.",
    "I saved the password somewhere I can no longer locate.",
    "I had all the documents except the one they specifically asked for.",
    "I left early and got stuck in the traffic that doesn't exist until you're in it.",
    "I planned a shortcut that turned out to be a longcut.",
    "My phone updated while I was using it and asked for a restart.",
    "I was going to call back but the voicemail was long and I couldn't focus.",
    "I got there and realized I forgot the thing the trip was for.",
    "I assumed I'd remember and that was my first mistake.",
    "I was available but didn't notice the notification for a long time.",
    "I thought I locked the car but the beep was just a nearby car.",
    "I forgot to carry my umbrella on the one day it decided to matter.",
    "I sent it to the right number with the wrong content.",
    "I mapped it and still took a wrong turn because I was looking at the map.",
    "I replied in my head and forgot the external step.",
    "I thought the store closed at seven but it was six.",
    "I marked it as done before I actually did it.",
    "I unsubscribed from the reminder emails.",
    "I registered late and the available slots were all inconvenient.",
    "I had a plan and I trusted the plan more than I should have.",
    "I meant to charge it before I left, I just didn't do that.",
    "I knew where it was until I moved it somewhere safe.",
    "I was going to show up and then time caught up to my intentions.",
    "I read the instructions after and they were very different from how I read them before.",
    "My voicemail is full so I missed the reminder call.",
    "I double-booked myself and forgot to resolve it.",
    "I assumed it would go faster than it went.",
    "I got the notification but I was in the middle of something.",
    "I was confident in a piece of information that was not accurate.",
    "I went the right way initially and then course-corrected incorrectly.",
    "I backed up everything except the thing I needed most.",
    "I asked someone else to remind me and they forgot too.",
    "I kept meaning to do it and meaning to is genuinely exhausting.",
    "I finished getting ready and then sat down and lost the momentum.",
    "I thought I had more time than I had.",
    "I planned around a version of traffic that does not exist on Fridays.",
    "I put it in a bag and brought the wrong bag.",
    "I checked in online but forgot that checking in and showing up are different.",
    "The link in the email didn't work and the instructions said to click the link.",
    "I did it but did it wrong and then ran out of time to do it right.",
    "I was waiting for a confirmation that was in my spam folder.",
    "I started strong and then the middle part happened.",
    "I arrived on the correct day, just for the wrong week.",
    "I forwarded the details and apparently not all of the details.",
    "I went to sleep planning to get up early and my sleep had a different plan.",
    "I told myself it would take ten minutes and underestimated by a significant amount.",
    "I was going to be responsible about it and then I wasn't.",
    "I figured I'd remember without writing it down and I was wrong about that.",
  ]

};

// keep track of the last excuse so we don't repeat immediately
let lastExcuse = "";

const categoryBtns = document.querySelectorAll(".category-btn");
const generateBtn = document.getElementById("generate-btn");
const excuseOutput = document.getElementById("excuse-output");
const copyBtn = document.getElementById("copy-btn");
const countDisplay = document.getElementById("excuse-count");

let currentCategory = "school";

// set the active category button
function setActiveCategory(cat) {
  currentCategory = cat;
  categoryBtns.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.category === cat) {
      btn.classList.add("active");
    }
  });
}

function getRandomExcuse() {
  const list = excuses[currentCategory];
  let excuse;
  // try a few times to avoid repeating the last one
  for (let i = 0; i < 5; i++) {
    const idx = Math.floor(Math.random() * list.length);
    excuse = list[idx];
    if (excuse !== lastExcuse) break;
  }
  return excuse;
}

function showExcuse() {
  const excuse = getRandomExcuse();
  lastExcuse = excuse;

  excuseOutput.classList.add("fade-out");

  setTimeout(() => {
    excuseOutput.textContent = excuse;
    excuseOutput.classList.remove("fade-out");
    excuseOutput.classList.add("fade-in");
    copyBtn.style.display = "inline-block";

    setTimeout(() => {
      excuseOutput.classList.remove("fade-in");
    }, 400);
  }, 200);
}

function copyExcuse() {
  const text = excuseOutput.textContent;
  if (!text || text === "Click the button above to generate an excuse.") return;

  navigator.clipboard.writeText(text).then(() => {
    const original = copyBtn.textContent;
    copyBtn.textContent = "Copied.";
    copyBtn.disabled = true;
    setTimeout(() => {
      copyBtn.textContent = original;
      copyBtn.disabled = false;
    }, 1500);
  }).catch(() => {
    // fallback for browsers that don't support clipboard api
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    copyBtn.textContent = "Copied.";
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1500);
  });
}

// count how many excuses there are total
function updateCount() {
  const total = excuses.school.length + excuses.parents.length + excuses.other.length;
  if (countDisplay) {
    countDisplay.textContent = total + " excuses in the database";
  }
}

// wire up buttons
categoryBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    setActiveCategory(btn.dataset.category);
  });
});

generateBtn.addEventListener("click", showExcuse);
copyBtn.addEventListener("click", copyExcuse);

// init
updateCount();
setActiveCategory("school");
