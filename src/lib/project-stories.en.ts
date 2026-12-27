// Inglês das páginas de projeto: tradução de project-stories.ts, capítulo a capítulo.
// Vídeos, abas e opções de imagem vêm do português; aqui fica só o texto.
export interface StoryText {
  hook: string;
  reel?: string[];
  chapters: { t: string; p?: string[]; list?: string[]; videoAlt?: string }[];
  close?: string;
  repo?: string;
}

export const storiesEn: Record<string, StoryText> = {
  adversia: {
    hook: 'What if you could hear the other side’s lawyer before the hearing?',
    chapters: [
      { t: 'Every argument has a blind spot', p: ['Whoever builds a case sees its strengths and underestimates its weaknesses. The date that doesn’t add up, the claim with no evidence, the unexpected question: they all tend to surface too late, at the hearing.'] },
      { t: 'The AI plays for the other side', p: ['The lawyer uploads the documents and writes what they intend to argue. AdversIA reads everything as opposing counsel would and returns the weak points, an evidence plan and a mock hearing.'] },
      { t: 'An AI that has to prove what it says', p: ['In a family case, a made-up quote can harm a real person. That’s why every passage the AI quotes is searched for in the uploaded document, and the report shows whether it was found. Any law, article or ruling that isn’t in the case material stays out; when there isn’t enough to go on, the system says so.'] },
      { t: 'My part', p: ['I worked on the back end and the front end with the team. I also published the demo version, with 32 fictional cases anyone can try without signing up, and redesigned the interface.'] },
    ],
    close: 'Getting the model to answer was the quick part. The real work was deciding when not to believe it.',
  },
  mkpause: {
    hook: 'No one should go through a hard moment at school with nowhere to pause.',
    reel: ['Student', 'Levels of support', 'Teacher', 'Clinical psychologist', 'Administration'],
    chapters: [
      { t: 'It hits in the middle of class', p: ['Before a test, after a conflict, halfway through a lesson. The student has nowhere to pause, and the people who could help only find out later.'] },
      { t: 'A pause in three steps', p: ['Say how you feel, do a short activity (guided breathing, a game or a video) and say how you feel afterwards. And choose how much support you want:'], list: [
        '“I want to take a pause”: the platform suggests an activity and notifies no one.',
        '“I need to leave the room”: the teacher gets a notice, which ends when the student returns.',
        '“I’m not okay”: the teacher and the school psychologist are alerted together, and the alert can’t be cancelled.',
      ] },
      { t: 'Each person sees only what they need', p: ['Teachers and psychologists receive alerts and write notes. Clinical psychologists follow mood before and after the pauses. Administrators see indicators that are always aggregated, exposing no one.'] },
      { t: 'My part', list: [
        'I prototyped the screens and built the web interface in React, TypeScript and Vite, bringing back end and interface into the same codebase.',
        'Sign-up and linking through access codes, invitations for guardians and email notifications.',
        'A clinical dashboard connected to the API, and indicators for administrators.',
        'The PianoPause game running inside the web app, plus the MVP fixes: levels, alerts, videos, sound and schools.',
      ] },
      { t: 'For any student', p: ['Mouse, keyboard, touch or screen reader. VLibras for Brazilian Sign Language, a breathing exercise with less motion, and axe-core tests so accessibility isn’t lost with each change.'] },
      { t: 'Support, not treatment', p: ['MKpause doesn’t diagnose, doesn’t replace professionals and isn’t an emergency service.'] },
    ],
  },
  cobot: {
    hook: 'One command on Discord, and the bot takes care of the rest.',
    chapters: [
      { t: 'The forum was always full of expired events', p: ['Coffee & Code shares tech events on Discord. Each post took several manual steps, and the ones that had ended stayed there, confusing newcomers.'] },
      { t: 'It posts, tags and cleans up after itself', list: [
        '/evento criar: title, dates, place, link, type, format, price, topic and image all at once.',
        'The forum tags come from that information; if one is missing, the bot says so instead of breaking.',
        'Every 30 seconds it checks the deadlines. Registration closed, post gone.',
      ] },
      { t: 'A real service', p: ['A Linux VM on Oracle Cloud’s free tier. A systemd service that starts with the machine and comes back on its own if it crashes. SQLite is kept out of Git on purpose, so a test never overwrites production.'] },
      { t: 'Plan B taught me more', p: ['The first host had no room left on its free plan. Running my own VM was more work, and it taught me about logs, automatic restarts, releasing versions and writing a manual so the club can maintain the bot.'] },
    ],
    close: 'Today the forum shows only open opportunities, and the team looks after what matters: the community.',
    repo: 'Repository',
  },
  'acessa-mais': {
    hook: 'Accessibility on the street, on screen, in the classroom and at work, all in one place.',
    chapters: [
      { t: 'What it is', p: ['A website that brings together information on accessibility in the city, online, in education and at work, plus a page of tools.'] },
      { t: 'From scratch to live', p: ['I researched the content, wrote the texts and built the whole site in HTML, CSS and JavaScript, with VLibras built in.'] },
    ],
  },
  datasus: {
    hook: 'A robot that takes on TabNet so no one has to repeat the same clicks.',
    chapters: [
      { t: 'An old system, the same steps', p: ['Looking up different periods in DATASUS’s TabNet means repeating everything in a slow system and putting the results together by hand.'] },
      { t: 'My part', p: ['The idea for the topic was mine, and I built the extraction and cleaning modules.'], list: [
        'Extraction (RPA): Selenium fills in the filters and reads the table, with an explicit wait at each step.',
        'Cleaning: removes the “Total” footers and empty rows and columns, and standardizes the names.',
      ] },
      { t: 'Built to keep going', p: ['Each period runs in its own process, anything already downloaded is skipped on the next run, and the reader tries three strategies before giving up.'] },
    ],
  },
  'amostra-47': {
    hook: 'A mystery that only formal logic can solve.',
    chapters: [
      { t: 'The challenge', p: ['Turn mathematical logic into something you want to play: a detective case that can only be solved by deduction, and a game where the player follows that same reasoning.'] },
      { t: 'The story', videoAlt: 'The game’s opening video: the city in ruins after the pandemic, Giulia reading her father’s email and arriving at the Helix Complex', p: ['Fourteen years ago, Amostra 47 (Sample 47) escaped from the Helix Complex and brought the world to a halt. The blame fell on Giovani Pistori, the head of security. Today his daughter, Giulia, finds an email her father never read and enters the abandoned lab to clear his name.'] },
      { t: 'Working backwards', p: ['First the logical proof, then the story that hides it.'], list: [
        'Each clue is a formal premise; the solution follows from Modus Ponens, Modus Tollens and De Morgan.',
        'Seven employees, each with a role, a story and a link to a piece of evidence.',
        'Scenes, items, maps and sprites in pixel art, plus the opening video.',
        'The items move every round: you can’t memorize the way through.',
      ] },
      { t: 'My part', p: ['Everything was done together. Within that, I focused mainly on the story and the art, including the character sprites.'] },
    ],
  },
};
