export type Concern = {
  slug: string;
  name: string;
  short: string;
  /** Ways people often put it. Illustrative wording, not client quotes. */
  sounds: [string, string, string];
  sessions: string;
  ask: [string, string];
  session: SessionType;
  /** Words used by the built-in matcher when the AI is not connected. */
  words: RegExp;
};

export type SessionType = "Individual therapy" | "Child or teen therapy" | "Couples therapy";

export const concerns: Concern[] = [
  {
    slug: "anxiety",
    name: "Anxiety",
    short:
      "Worry that won't switch off, a racing heart, or avoiding things you used to do. Therapy can help you notice the pattern and respond to it differently.",
    sounds: ["I can't turn my brain off at night.", "I keep cancelling plans at the last minute.", "I'm always waiting for something to go wrong."],
    sessions:
      "You might map out what sets the worry going, what you do next, and what that costs you. Then you try small changes between visits and look at what happened together.",
    ask: ["What would we work on first?", "What could I practice between sessions?"],
    session: "Individual therapy",
    words: /anxi|worr|panic|nervous|racing (heart|mind|thoughts)|on edge|overthink|can'?t (sleep|relax|switch off|turn .{0,14}off)|fear|dread|avoid/i,
  },
  {
    slug: "depression",
    name: "Depression",
    short:
      "Low energy, losing interest, or feeling flat for weeks. Therapy can help you understand it and take small, doable steps.",
    sounds: ["Everything takes so much effort.", "I don't enjoy the things I used to.", "I'm fine, I'm just tired all the time."],
    sessions:
      "Early visits are often about getting a clear picture of your days and choosing one or two steps small enough to manage. The pace follows your energy.",
    ask: ["How will we know if this is helping?", "What if I don't have the energy to do anything between visits?"],
    session: "Individual therapy",
    words: /depress|low mood|sad|empty|flat|numb|no energy|tired all|hopeless|cry|lost interest|don'?t enjoy|unmotivated/i,
  },
  {
    slug: "bipolar-disorder",
    name: "Bipolar disorder",
    short:
      "Shifts between very high and very low periods that affect sleep, energy and decisions. Therapy can help you notice early signs, build routines and plan for steadier days.",
    sounds: ["Some weeks I barely need sleep.", "I make big decisions, then regret them.", "I never know which version of the month I'll get."],
    sessions:
      "Sessions can focus on routines, sleep, spotting early signs and planning ahead with people you trust. We don't prescribe, so therapy here works alongside your own prescriber.",
    ask: ["How do you work with my prescriber?", "Can we write a plan for early warning signs?"],
    session: "Individual therapy",
    words: /bipolar|mania|manic|mood swings?|highs and lows|barely (need )?sleep/i,
  },
  {
    slug: "adhd",
    name: "ADHD",
    short:
      "Trouble with focus, planning or restlessness at school, work or home. Therapy can build practical skills for focus, planning and frustration.",
    sounds: ["I start ten things and finish none.", "I know what to do, I just can't begin.", "Homework turns into a fight every night."],
    sessions:
      "Expect practical work: breaking tasks down, setting up reminders that you'll actually use, and handling the frustration that builds when things slip.",
    ask: ["Do you work with schools or caregivers?", "What skills would we start with?"],
    session: "Individual therapy",
    words: /adhd|add\b|focus|concentrat|distract|procrastinat|forget|disorgani|restless|can'?t (start|finish|sit still)|homework/i,
  },
  {
    slug: "ocd",
    name: "OCD",
    short:
      "Unwanted thoughts that keep returning, or routines that are hard to stop. CBT-based therapy can help you face them step by step.",
    sounds: ["I check the door five times and still feel unsure.", "The thought makes no sense, but it won't leave.", "It's quicker to just do the routine."],
    sessions:
      "You and your therapist agree on a gradual plan and take it one step at a time. Nothing is sprung on you, and you can ask why at every stage.",
    ask: ["What does working step by step look like?", "How can my family help without feeding the routine?"],
    session: "Individual therapy",
    words: /\bocd\b|obsess|compuls|intrusive|unwanted thought|ritual|checking|check (the|my)|germs|contaminat|wash(ing)? my hands/i,
  },
  {
    slug: "stress-and-burnout",
    name: "Stress and burnout",
    short:
      "When rest stops working and everything feels urgent. We look at what's driving it and what can realistically change.",
    sounds: ["A weekend off doesn't touch it.", "I snap at people I love.", "I can't remember the last time I wasn't behind."],
    sessions:
      "You sort what's yours to carry from what isn't, look at what can realistically change, and practice saying so out loud.",
    ask: ["What if I can't change my job right now?", "How often would we meet?"],
    session: "Individual therapy",
    words: /stress|burn(ed|t)?[- ]?out|overwhelm|exhaust|work(load)?|\bjob\b|deadline|too much|behind on|\bboss\b/i,
  },
  {
    slug: "trauma",
    name: "Trauma",
    short:
      "When something that happened still shapes how safe you feel. We start with steadiness, and you decide what to share and when.",
    sounds: ["It was years ago, so why now?", "I'm always scanning the room.", "I don't want to have to tell the whole story."],
    sessions:
      "The first aim is feeling steady in the room. You don't have to tell the story at the start, and you can stop or slow down whenever you need to.",
    ask: ["Do I have to talk about what happened?", "What do we do if a session feels like too much?"],
    session: "Individual therapy",
    words: /trauma|ptsd|flashback|nightmare|assault|accident|happened to me|jumpy|abus/i,
  },
  {
    slug: "children",
    name: "Children",
    short:
      "Big feelings, worries, or changes at home or school. Sessions use age-appropriate ways to build coping skills, with caregivers involved.",
    sounds: ["She's had stomach aches every school morning.", "His meltdowns are getting bigger.", "We've tried everything we can think of."],
    sessions:
      "Children don't have to sit and explain themselves. Sessions are fitted to their age, and caregivers are part of the plan so the skills carry on at home.",
    ask: ["How will you involve us as caregivers?", "How should I explain therapy to my child?"],
    session: "Child or teen therapy",
    words: /\b(my )?(child|children|kid|kids|son|daughter|toddler)\b|meltdown|tantrum|year[- ]old/i,
  },
  {
    slug: "teens",
    name: "Teens",
    short:
      "A space of their own to talk about mood, friendships, school and family, with clear agreements about privacy and safety.",
    sounds: ["They've stopped telling us things.", "Nobody at school gets it.", "I don't want my parents to know everything."],
    sessions:
      "Teens get time of their own. What stays private and what gets shared with caregivers is talked through at the start, so nobody is surprised later.",
    ask: ["What will you share with parents, and what stays private?", "What if my teen doesn't want to come?"],
    session: "Child or teen therapy",
    words: /teen|adolescen|high school|middle school|\b1[3-9][- ]year/i,
  },
  {
    slug: "couples",
    name: "Couples",
    short:
      "The same argument on repeat, distance, or a decision you can't make alone. We work on how you talk and listen to each other.",
    sounds: ["We have the same fight about the dishes.", "We're more like roommates.", "We can't decide, and it's wearing us down."],
    sessions:
      "You come together. The work is on how the conversation goes, including how it starts and what each of you hears, more than on who is right.",
    ask: ["What if one of us isn't sure about coming?", "Do you ever see us separately?"],
    session: "Couples therapy",
    words: /couple|partner|husband|wife|marriage|spouse|boyfriend|girlfriend|relationship|argu(e|ing|ment)|we (keep )?fight/i,
  },
  {
    slug: "life-changes",
    name: "Life changes",
    short:
      "A move, new baby, breakup, job loss or new role. Even good changes can knock you off balance.",
    sounds: ["This is what I wanted, so why am I miserable?", "Everything I knew how to do has changed.", "I don't feel like myself here."],
    sessions:
      "You make room for what you've left behind as well as what's new, then work out what you want to keep steady while the rest moves.",
    ask: ["Is this enough of a reason to come?", "Could a few sessions be enough?"],
    session: "Individual therapy",
    words: /mov(ed|ing)|new (baby|job|role|city)|break ?up|broke up|divorc|laid off|lost my job|retire|graduat|transition|big change/i,
  },
  {
    slug: "grief",
    name: "Grief",
    short:
      "There's no schedule for loss. Therapy offers room for it, without pushing you to move on.",
    sounds: ["Everyone else has gone back to normal.", "I'm angry, and I feel bad for being angry.", "I still reach for the phone to call."],
    sessions:
      "You can talk about the person, the loss, or an ordinary Tuesday. There's no set order and no point where you're supposed to be finished.",
    ask: ["Is it too soon to come, or too late?", "What if I just want to talk about them?"],
    session: "Individual therapy",
    words: /grie(f|v)|loss of|passed away|died|death|funeral|miss (him|her|them)|mourning|bereave/i,
  },
];

export const concernBySlug = (slug: string) => concerns.find((c) => c.slug === slug);
export const concernSlugs = concerns.map((c) => c.slug) as [string, ...string[]];
