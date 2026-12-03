/**
 * Founder-led articles for the Teams side of the site.
 *
 * Rules for anything added here: no invented statistics, no fabricated client
 * examples, and every external figure carries its source in the text so a
 * reader can check it. Where something is our opinion, it reads as opinion.
 */

export type InsightSection = {
  heading?: string;
  paragraphs: string[];
};

export type InsightAudience = "workplace" | "educators" | "parents";

export type InsightPost = {
  slug: string;
  title: string;
  description: string;
  audience: InsightAudience;
  date: string;
  readTime: string;
  seoTitle?: string;
  seoDescription?: string;
  sections: InsightSection[];
};

export const AUDIENCE_LABELS: Record<InsightAudience, string> = {
  workplace: "Workplace teams",
  educators: "Educator teams",
  parents: "For parents",
};

export const insights: InsightPost[] = [
  {
    slug: "claude-for-teachers-what-it-means-for-kenyan-educators",
    title: "Claude for Teachers, and what it means for educators in Kenya",
    description:
      "Anthropic’s teacher-focused AI launched in July 2026 for US schools. The more important signal is that AI companies now build for teachers, not around them. What Kenyan schools can take from it today.",
    audience: "educators",
    date: "2026-07-23",
    readTime: "6 min",
    seoTitle: "Claude for Teachers: What It Means in Kenya",
    seoDescription: "Anthropic's teacher-focused AI launched in July 2026 for US schools. The bigger signal: AI companies now build for teachers. What Kenyan schools can use.",
    sections: [
      {
        paragraphs: [
          "For two years, most talk about AI in schools has been about students: should they use it, should schools ban it, does homework still mean anything when an essay takes seconds to generate. Those questions matter, but they skip the people at the centre of learning. Teachers.",
          "That is why Anthropic’s launch of Claude for Teachers on 14 July 2026 is worth a Kenyan educator’s attention, even though it is not yet available here. It is free for verified K-12 teachers in the United States, with lesson and activity tools connected to curricula mapped to US state standards.",
        ],
      },
      {
        heading: "The signal matters more than the product",
        paragraphs: [
          "Google, OpenAI, Khan Academy and now Anthropic are all building tools aimed at teachers. Whatever you think of any one product, the direction is clear. The question is shifting from whether AI can replace teachers to how AI can support them.",
          "That is a far more useful question. Technology companies have promised to transform education for decades: computers in classrooms, internet in schools, learning platforms everywhere. One thing has held throughout. Technology on its own does not improve learning. The teacher using it, and the environment it lands in, decide the outcome.",
        ],
      },
      {
        heading: "AI makes the teacher’s role bigger, not smaller",
        paragraphs: [
          "When information is instant, learners need someone to help them judge what is accurate and worth trusting. When AI can produce an answer in seconds, students need teachers who can show them how to ask a better question. And as the tools get more powerful, human judgement, creativity and ethics matter more, not less.",
          "In our own work teaching AI literacy to children, the same lesson keeps coming back. Access to technology is not the hard part. Guidance is, and that guidance comes from educators.",
        ],
      },
      {
        heading: "The concerns are real",
        paragraphs: [
          "Many teachers, especially across Africa, still have little access to AI tools or training. There are serious questions about learner privacy, equity and responsible use, and a real risk that AI widens the gaps between well-resourced schools and everyone else. Some US commentators have raised concerns about the Claude for Teachers launch for similar reasons.",
          "Those concerns deserve answers, not dismissal. But they are arguments for training teachers well, not for keeping them out of the conversation.",
        ],
      },
      {
        heading: "What Kenyan schools can do now",
        paragraphs: [
          "Kenyan teachers do not need to wait for a US product to arrive. TSC and Microsoft Elevate already offer free, self-paced AI pathways for TSC-employed teachers. Start there if your staff are eligible.",
          "Then build the habits no product provides: agreeing what learner information never goes into an AI tool under Kenya’s Data Protection Act 2019, checking AI-drafted material before it reaches learners, and deciding, as a department, which tasks are worth using AI for at all.",
          "The future of education was never going to be teachers against AI. The opportunity is teachers who understand AI, learners who use it responsibly, and schools that bring out the strengths of both. Our [six-session programme for educator teams](/teams#educators) is built for exactly that, and [AI for schools in Kenya](/ai-for-schools-kenya) sets out how we work with learners too.",
        ],
      },
    ],
  },
  {
    slug: "kenya-has-ai-builders-the-gap-is-ai-users",
    title: "Kenya has AI builders. The bigger gap is everyone who could use AI.",
    description:
      "A weekend of Kenyan builders solving local problems with AI showed what the ecosystem can do. It also showed the real gap: most people who could benefit from AI still do not know how to use it.",
    audience: "workplace",
    date: "2026-09-10",
    readTime: "6 min",
    seoTitle: "Kenya Has AI Builders. The Gap Is AI Users.",
    seoDescription: "Kenyan builders solving local problems with AI showed what the ecosystem can do and the real gap: most people who could use AI still don't know how.",
    sections: [
      {
        paragraphs: [
          "Most conversations about AI revolve around the technology: the newest models, the latest tools, the race to build something bigger.",
          "Impact Lab: AI Mashinani, run by Claude Community Nairobi with Anthropic’s backing at Hackhouse Africa over the weekend of 25 and 26 July 2026, felt different. Kenyan developers, founders, students and innovators spent the weekend using AI to solve problems ordinary people actually face.",
        ],
      },
      {
        heading: "Starting with the problem, not the tool",
        paragraphs: [
          "The event ran five tracks with Kenyan names: Afya (health), Kilimo (agriculture), Elimu (education), Huduma (government services) and Biashara (small business). Instead of starting with AI and hunting for a use, teams started with the people they were building for.",
          "One team worked on helping teachers prepare lessons where internet access is unreliable and resources are thin. Another looked at getting farmers the information they need before a costly trip to buy inputs. Others took on health and small-business problems.",
          "For years, African technology has been criticised for importing solutions designed elsewhere. This room was doing the opposite: building for local realities, by people who understand them first-hand.",
        ],
      },
      {
        heading: "The question we left with",
        paragraphs: [
          "As encouraging as the weekend was, we left with a bigger question. Who will use these tools?",
          "The success of AI in Kenya will not be decided by how many hackathons we host, prototypes we build or startups we launch. It will be decided by whether ordinary people know how to use AI in the first place.",
          "Many Kenyans have heard of ChatGPT or Claude, and some have tried them. But a large number still do not know how to use them well. Writing a clear request is unfamiliar. Many people cannot yet see how AI could support their work, save them time or help with everyday problems. The distance between the people building AI and the people who could benefit from it is enormous.",
        ],
      },
      {
        heading: "What AI could do for ordinary work",
        paragraphs: [
          "A boda boda rider could use AI to draft messages to customers, plan the day or keep simple records. A duka owner could use it for marketing, bookkeeping support and customer communication. A teacher could prepare lessons faster. A farmer could get information before making a costly decision.",
          "None of that happens on its own. People need the skills and the confidence to use these tools well and safely.",
        ],
      },
      {
        heading: "AI literacy is the next digital literacy",
        paragraphs: [
          "Just as digital literacy became essential in the internet era, AI literacy is becoming essential now. The builders are here. The energy is here. The will to solve African problems is here.",
          "The work now is making sure AI knowledge reaches beyond developers and tech communities, to young people entering the job market, to small business owners, and to the teams that keep organisations running. The future of AI in Africa will not be defined only by the tools we build, but by how many people we equip to use them.",
          "That is why AkiliNest upskills young people with practical AI so they stay relevant in the job market and grow their enterprises. See [AI training for youth](/ai-classes#youth), or bring practical AI to your organisation through [corporate AI training](/teams#corporate).",
        ],
      },
    ],
  },
  {
    slug: "ai-usage-policy-kenyan-organisations",
    title: "How to write an AI usage policy for a Kenyan organisation",
    description:
      "A one-page policy your staff will actually follow, what it must cover under the Data Protection Act 2019, and the mistakes that make policies get ignored.",
    audience: "workplace",
    date: "2026-09-01",
    readTime: "9 min",
    seoTitle: "How to Write an AI Usage Policy in Kenya",
    sections: [
      {
        paragraphs: [
          "Most Kenyan organisations are in the same position: staff are already using AI tools daily, and there is no written position on it. Not because anyone decided against writing one, but because nobody owns the task and it never becomes urgent until something goes wrong.",
          "This is how to write one that people follow. It should take an afternoon and fit on one page.",
        ],
      },
      {
        heading: "Why one page, and why not longer",
        paragraphs: [
          "A fifteen-page policy is read once by the person who wrote it. An unread policy is worse than none, because it creates the impression of control while the actual behaviour goes unmanaged.",
          "The test is whether a new joiner can read it in three minutes and know what to do on their first day. If it needs a training session to explain, it is too long.",
        ],
      },
      {
        heading: "What it must cover under Kenyan law",
        paragraphs: [
          "The Data Protection Act 2019 governs personal data, and those obligations apply regardless of which tool processed it. Your policy needs to be explicit that personal data about identifiable people does not go into a public AI tool: names, phone numbers, ID numbers, addresses, medical details, staff records, learner records.",
          "Children's data warrants a stricter line, and organisations working with young people should say so separately rather than relying on the general rule.",
          "If your organisation has a data protection officer, name them in the policy as the person to ask. If it does not, name whoever owns the decision anyway. A policy with no named human is a policy with no route for edge cases.",
        ],
      },
      {
        heading: "The five sections a working policy needs",
        paragraphs: [
          "What tools are approved, and on which accounts. Be specific about the difference between a personal free account and a business tier, because most staff do not know that the terms differ, and that distinction is doing most of the work in your risk position.",
          "What never goes in. The short list above, plus client-confidential material, unpublished commercial information, and credentials of any kind.",
          "What good use looks like. Policies that only prohibit get ignored, because the tool genuinely helps. Say what people should use it for: drafting, summarising, restructuring, checking, generating options.",
          "Who checks the output, and against what. Nothing goes out unverified. Name the standard: facts checked against source, nothing asserted that the author cannot defend.",
          "Who to ask. One named person, and a norm that asking is welcome rather than an admission of ignorance.",
        ],
      },
      {
        heading: "Teach the substitution, not just the prohibition",
        paragraphs: [
          "The most common failure is a policy so strict that staff quietly ignore it, because the tool saves them an hour and the rule feels absolute.",
          "Include the workaround explicitly: strip the identifying detail and keep the shape of the task. Client A instead of the client's name. Representative figures instead of the real ones. Staff get the same help with almost none of the exposure, and you get a rule people can actually comply with.",
          "A policy that offers a legitimate route is followed. One that only forbids gets routed around.",
        ],
      },
      {
        heading: "The test that covers what the list misses",
        paragraphs: [
          "No list anticipates every case, so give people a judgement test for anything not covered: would you be comfortable if this text appeared in a screenshot on a public forum, attributed to this organisation?",
          "It is blunt and it works, because it moves the decision from a rule nobody memorised to an instinct everyone already has.",
        ],
      },
      {
        heading: "Where to put it and how to keep it alive",
        paragraphs: [
          "Not in a shared drive folder. Pin it in the channel where the team already works, and put it in the onboarding pack. If it is somewhere people have to go looking, it does not exist.",
          "Review it every six months. The tools change, your team finds new uses, and the edge cases people asked about should be written back into the document so the same question is not answered four times.",
        ],
      },
      {
        heading: "The mistakes that make policies fail",
        paragraphs: [
          "Written by legal alone, so it manages risk and gives no guidance on use. Staff read it as a ban and ignore it.",
          "Written by IT alone, so it lists approved software and says nothing about judgement or quality.",
          "Banning AI outright. This does not stop use; it moves it to personal devices where you have no visibility at all, which is strictly worse than a managed position.",
          "Never mentioning it again after the launch email.",
        ],
      },
      {
        heading: "If you would rather not write it yourselves",
        paragraphs: [
          "Building this document is part of the AkiliNest Custom Playbook, and Session 1 of our 6-Session Corporate AI Program establishes exactly this: company policy, data classification, and the specific scenarios that are out of bounds for your organisation.",
          "Teams usually find the conversation easier with an outside facilitator, because it stops being about who has been doing it wrong and becomes a decision the group makes together.",
          "But this article is genuinely the agenda. Take an afternoon and write it yourselves if you would rather.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-ai-training-provider-kenya",
    title: "How to choose an AI training provider in Kenya",
    description:
      "Nine questions that separate providers who change how a team works from providers who deliver a good day out. Useful whoever you end up hiring.",
    audience: "workplace",
    date: "2026-09-01",
    readTime: "9 min",
    sections: [
      {
        paragraphs: [
          "There are more AI training providers in Kenya every month, and the marketing has converged to the point of uselessness. Practical. Hands-on. Real-world. Built for African teams. Everyone says the same six things.",
          "These are the questions we would ask. We have tried to write them so they work on us as well as on everyone else, and we say plainly where our own answer is a weakness.",
        ],
      },
      {
        heading: "1. What exists at the end that did not exist before?",
        paragraphs: [
          "The single most useful question. A provider who has thought about outcomes answers with artefacts: a prompt library, documented workflows, a written AI policy, quality checklists, measured baselines.",
          "A provider who has not answers with adjectives. Your team will be confident, empowered, AI-ready. None of that can be handed to someone who joins in March.",
        ],
      },
      {
        heading: "2. Is the material built on our work or on examples?",
        paragraphs: [
          "Ask them to describe how they would handle one specific recurring task from your week. A provider who builds on client material can do this in the conversation. One who runs a fixed curriculum will steer back to their module list.",
          "Neither is wrong, but they are different products at different prices. A fixed curriculum is fine for general literacy. It will not fix a bottleneck.",
        ],
      },
      {
        heading: "3. How many people per facilitator, and is it one team?",
        paragraphs: [
          "Group size is where a low price usually comes from. Forty people in a room with one facilitator is a lecture, whatever it says on the invoice.",
          "Ask also whether they want one team or a mixed room. Mixed rooms are easier to fill and much harder to make useful, because the work everyone brings has nothing in common.",
        ],
      },
      {
        heading: "4. What happens in the month after?",
        paragraphs: [
          "This is where adoption dies. People return to a full inbox and revert to how they worked before, and by week three the workshop is a memory.",
          "Ask what support exists after delivery and whether it costs extra. A provider with no answer is selling an event.",
        ],
      },
      {
        heading: "5. Are they tied to one vendor?",
        paragraphs: [
          "Some providers are effectively resellers, and the training routes towards the tool they are certified in. That can still be useful, but you should know it going in.",
          "Ask directly: which tools will we cover, and do you have a commercial relationship with any of them? Then ask what they would say if the right answer for a task is a tool they do not sell.",
        ],
      },
      {
        heading: "6. How do they handle data and privacy?",
        paragraphs: [
          "You will be putting real work in front of them, and their material will shape what your staff paste into tools for the next two years.",
          "Ask what they will do with the documents you share, whether sessions use free or business tiers, and how they teach the Data Protection Act 2019 obligations. A provider who has not thought about this will teach your team habits you later have to undo.",
        ],
      },
      {
        heading: "7. Can they say what they are not good at?",
        paragraphs: [
          "A soft question that tells you a lot. Everyone can list strengths. A provider who can tell you which engagements they turn down, or where another approach would serve you better, is describing a real practice rather than a sales page.",
          "For us: we are not the right choice if you want a certification programme or a large open cohort. We work with one team at a time on their own work, and that is a worse fit for organisations who mainly need credentials.",
        ],
      },
      {
        heading: "8. What proof do they have, and how specific is it?",
        paragraphs: [
          "Client logos are the weakest form of proof, because a logo does not tell you what was delivered or whether it worked. A named result with a mechanism is stronger: this team, this task, this measurement before and after.",
          "Be equally sceptical of large round productivity numbers with no method attached. Ask how it was measured, and who measured it.",
          "Where we stand: AkiliNest is a young company, and we do not have a long client list to show you. We were selected for H.E.R.O. 2026, one of 20 startups from 324 applications across 23 countries, and we have been running AI programmes with young people longer than we have with teams. If a track record of enterprise delivery is your main criterion, weigh that honestly.",
        ],
      },
      {
        heading: "9. Do they measure anything?",
        paragraphs: [
          "Most training is never evaluated, which is why the same organisations buy it repeatedly with no idea whether it worked.",
          "Ask whether they establish a baseline before training and re-measure afterwards. If they do not, you will have no way of judging the result other than how people felt on the day.",
          "Our programme measures 1 to 2 tasks per department in Session 1 and re-measures them in Session 5, so the number you end up quoting internally is yours.",
        ],
      },
      {
        heading: "The shortest version",
        paragraphs: [
          "If you only ask two questions, ask what exists at the end that did not exist before, and what happens in the month after. Those two separate providers who change how a team works from providers who deliver a good day out.",
          "If you would like to put these questions to us, tell us your team size and what fills their week.",
        ],
      },
    ],
  },
  {
    slug: "corporate-ai-training-cost-kenya",
    title: "What does corporate AI training cost in Kenya?",
    description:
      "What published prices in the Kenyan market actually look like, what drives the number up or down, and what to compare before you commit.",
    audience: "workplace",
    date: "2026-09-01",
    readTime: "8 min",
    sections: [
      {
        paragraphs: [
          "This is the question every leadership team asks second, straight after deciding AI training is probably worth doing. It is also the one most providers avoid answering until they have you on a call.",
          "We do not publish a rate card either, and further down we explain why. But you should not have to go into a conversation with no idea what the market looks like, so here is what actually drives the number.",
        ],
      },
      {
        heading: "What the Kenyan market currently looks like",
        paragraphs: [
          "A few providers publish prices. Engagements described as a readiness audit or assessment tend to sit at the lower end. Programme-style engagements that produce a shared operating framework sit higher. Cohort-based training for a whole team sits higher again.",
          "As a rough orientation, published Kenyan corporate AI offers in 2026 range from roughly KES 80,000 for a short team programme to KES 350,000 and above for a full cohort. Anything materially below that band is usually a single half-day session, and anything materially above usually includes ongoing consulting.",
          "Treat that as a shape rather than a quote. Two engagements at the same price can differ enormously in what they leave behind.",
        ],
      },
      {
        heading: "The five things that actually move the price",
        paragraphs: [
          "How many people, and whether they are in one team. Training one department on their shared work costs less per head and works better than training forty people from nine departments who have nothing in common.",
          "How much customisation. Generic material delivered well is cheaper. Material rebuilt around your documents, your templates and your industry costs more and is the reason anything survives the workshop.",
          "How many sessions, and over what period. A single day is the cheapest thing anyone can sell you. It is also the format most likely to leave no trace by the following month.",
          "Whether anything is written down. A programme that produces an internal policy, a prompt library or a set of standards costs more than one that produces a slide deck, because someone has to write it.",
          "Whether there is follow-up. Support after delivery is the most commonly cut item and the most commonly regretted one.",
        ],
      },
      {
        heading: "The cheapest option is usually the most expensive",
        paragraphs: [
          "A half-day generic workshop for a large group is the lowest number on any quote sheet. It is also the format with the worst record: people enjoy it, nothing changes, and six months later the organisation concludes AI training does not work.",
          "The real cost of that is not the fee. It is the year you spend before anyone is willing to try again.",
          "If budget is genuinely tight, the better move is to train one team properly rather than the whole organisation superficially. One department with working AI workflows becomes the internal proof that justifies the next round.",
        ],
      },
      {
        heading: "What to compare, not just the number",
        paragraphs: [
          "Ask every provider the same four questions and the quotes become comparable.",
          "What will exist at the end that did not exist before? A prompt library, a written policy, documented workflows, measured baselines. If the answer is skills and awareness, there is nothing to hand to the next person who joins.",
          "How many people per facilitator, and is it one team or a mixed room?",
          "Is the material built on our work or on examples? Ask to see how they would handle one of your actual recurring tasks.",
          "What happens in the month after? Adoption dies in that month, and support in it is worth more than an extra day of training.",
        ],
      },
      {
        heading: "Why we scope rather than publish",
        paragraphs: [
          "A published price forces the provider to design one programme and sell it to everyone, because that is the only way the number stays true. That works for a fixed catalogue course. It does not work when the whole value is that the sessions are built on your material.",
          "So we scope on a discovery call: how many people, in which teams, what work repeats, what must never go near a tool, and what you want to be different in ninety days. Then we give you a figure and exactly what it covers.",
          "It also means we will tell you when a smaller engagement is the right one. A team of eight does not need what a bank needs, and quoting them the same thing would be dishonest.",
        ],
      },
      {
        heading: "What you get for the money with us",
        paragraphs: [
          "The AkiliNest 6-Session Corporate AI Program runs as six live sessions with support between them. Session 1 measures baseline tasks so there is a before. Session 5 re-measures them, so the hours-saved figure is yours rather than a claim from our marketing.",
          "You keep the prompt library, the documented workflows, the quality checklists, the written AI policy, and a 90-day scale roadmap with named owners.",
          "Tell us your team size and what fills their week, and we will tell you the number.",
        ],
      },
    ],
  },
  {
    slug: "ai-data-safety-rules-for-teams-kenya",
    title: "What should a workplace team never put into a public AI tool?",
    description:
      "A short, practical list your team can agree on in one meeting, and the reasoning behind each item.",
    audience: "workplace",
    date: "2026-08-31",
    readTime: "7 min",
    seoTitle: "What Teams Should Never Put Into Public AI",
    sections: [
      {
        paragraphs: [
          "Most teams have never had this conversation. Someone starts using an AI assistant because it saves them an hour, a colleague sees it and copies the habit, and within a few months the whole department is pasting work into a tool nobody has agreed the rules for.",
          "The problem is rarely a careless person. It is that nobody has ever written down what is in bounds. This is the list we work through with teams, and the reasoning behind each item, so you can hold the same conversation without us.",
        ],
      },
      {
        heading: "Start with what a public tool actually is",
        paragraphs: [
          "A public AI tool is one where you signed up with an email address and agreed to terms nobody read. The free and personal tiers of the major assistants are all in this category. Some of them use what you type to improve their models unless you turn that off, and the setting is usually buried.",
          "This is different from a paid business or enterprise tier, where the contract normally says your inputs are not used for training. It is different again from a tool your organisation has procured with a signed data processing agreement. Those distinctions matter, and most staff have no idea which category the tab they have open belongs to.",
          "So the first thing to establish is not a rule but a fact: which tools does your team actually use, and on which tier.",
        ],
      },
      {
        heading: "The list itself",
        paragraphs: [
          "Personal data about identifiable people. Names, phone numbers, ID numbers, addresses, medical details, staff records, learner records. Under Kenya's Data Protection Act 2019, personal data carries obligations that do not disappear because a tool made the work faster. If a person could be identified from what you are pasting, it does not go in.",
          "Anything covered by a client confidentiality clause. Most professional services contracts contain one, and it almost never carves out an exception for AI assistants. Check before, not after.",
          "Unpublished commercial information. Pricing you have not released, proposals in progress, financials, acquisition talk, anything under embargo. The risk here is less about a leak and more about you having no idea where it now lives.",
          "Credentials and keys of any kind. Passwords, API keys, access tokens, database strings. This should be obvious and it keeps happening, usually inside a longer block of pasted text where nobody noticed them.",
          "Whole source documents when a paragraph would do. This one is a habit rather than a category. Pasting an entire contract to ask about one clause exposes forty pages to answer a question about one.",
        ],
      },
      {
        heading: "The rule that covers what the list misses",
        paragraphs: [
          "No list survives contact with real work, so give the team a test they can apply to anything not on it. We use this one: would you be comfortable if this text appeared in a screenshot on a public forum, attributed to your organisation?",
          "It is blunt, but it is fast, and it works on the cases nobody anticipated. If the answer is no, the work either needs anonymising first or a tool with a contract behind it.",
        ],
      },
      {
        heading: "Anonymise rather than abstain",
        paragraphs: [
          "The failure mode of a strict policy is not that people follow it. It is that they ignore it quietly, because the tool genuinely helps and the rule feels absolute.",
          "A better answer for most day-to-day work is to strip the identifying detail and keep the shape of the task. Replace the client's name with Client A. Take out the account numbers. Change the specific figures to representative ones. You lose almost nothing, because what you actually wanted was help with structure, tone or logic, and none of that needed the real names.",
          "Teach the substitution and most of the risk goes away without anyone having to abstain.",
        ],
      },
      {
        heading: "Decide who to ask",
        paragraphs: [
          "Every list produces edge cases. The policy is only useful if there is a named person to bring them to and a norm that asking is welcome rather than an admission of ignorance.",
          "In smaller organisations this is usually whoever owns operations or compliance. It matters less who it is than that everyone knows, and that the answer gets written back into the list so the same question is not asked four times.",
        ],
      },
      {
        heading: "Write it down and put it where the work happens",
        paragraphs: [
          "A rule that lives in a slide deck from an induction session is not a rule. Put the list where people already are: pinned in the team channel, in the onboarding document, on one page rather than fifteen.",
          "One page is the right length. If it runs longer, it will not be read, and an unread policy is worse than none because it creates the impression of control without any.",
        ],
      },
      {
        heading: "Where this fits in what we do",
        paragraphs: [
          "Agreeing this list is part of the AkiliNest Custom Playbook, alongside the approved tool stack for each role and the quality checks that go with it. Teams tend to find the conversation easier with someone outside the organisation running it, because it stops being about who has been doing it wrong.",
          "If you would rather run it yourselves, this article is the agenda. Take an hour, work through the list, name the person to ask, and put the result somewhere people will actually see it.",
        ],
      },
    ],
  },
  {
    slug: "how-to-use-ai-safely-at-work-kenya",
    title: "How Kenyan teams can use AI safely in everyday work",
    description:
      "Kenya leads the world in AI use and almost none of it has been formally taught. Here is what safe, useful adoption looks like for an ordinary team.",
    audience: "workplace",
    date: "2026-08-31",
    readTime: "8 min",
    seoTitle: "How Kenyan Teams Can Use AI Safely at Work",
    sections: [
      {
        paragraphs: [
          "Kenya has the highest rate of ChatGPT use of any country in the world. According to the DataReportal and Meltwater Global Digital Report 2025, 42.1% of Kenyan internet users aged 16 and over had used it in the past month, ahead of the UAE, Israel and well ahead of the United States at 19.1%.",
          "That figure is usually reported as good news, and in one sense it is. But adoption and capability are different things. Almost none of that use has been formally taught, which means most Kenyan teams are running an unmanaged experiment: high usage, no shared standard, and no agreement on what the tools should touch.",
          "Safe adoption is not about slowing that down. It is about deciding four things.",
        ],
      },
      {
        heading: "One: decide what AI is allowed to touch",
        paragraphs: [
          "The instinct is to start with tools. Start with tasks instead. Take a week of your team's actual work and sort it into three piles.",
          "Work where AI is clearly useful and the stakes are low: first drafts, summarising long documents, restructuring notes, rewriting something for a different audience. Mistakes here are visible and cheap.",
          "Work where AI can help but a person must check: anything going to a client, anything with numbers in it, anything that will be quoted back to you. Use the tool, then verify.",
          "Work where AI has no business: final legal or medical judgement, anything involving personal data you cannot anonymise, and any decision about a specific person's employment, grades or entitlements.",
          "Most teams have never drawn this line explicitly, so everyone draws it privately and differently.",
        ],
      },
      {
        heading: "Two: agree what never goes in",
        paragraphs: [
          "Personal data about identifiable people, client-confidential material, unpublished commercial information, credentials. Kenya's Data Protection Act 2019 does not stop applying because a task got faster.",
          "The practical version of this rule is not abstinence, it is substitution. Strip the names and the account numbers and keep the shape of the problem. You almost always get the same help.",
        ],
      },
      {
        heading: "Three: check the output like you would a junior's work",
        paragraphs: [
          "These tools produce fluent text regardless of whether the content is correct. Fluency reads as confidence, which is exactly why unchecked output is dangerous in a way a hesitant draft from a new colleague is not.",
          "Three checks catch most of it. Are the facts and figures verifiable somewhere other than the tool? Does it sound like your organisation rather than like generic international English? Is anything asserted that you would not personally defend in a meeting?",
          "The third one matters most. If nobody on the team is willing to defend a sentence, it should not go out with your name on it.",
        ],
      },
      {
        heading: "Four: make the useful version reusable",
        paragraphs: [
          "Most teams treat every AI interaction as disposable. Someone works out a good approach for a monthly report, uses it once, and rebuilds it from scratch the following month.",
          "The compounding value is in capture. When something works, save the prompt with a note on what it is for, and put it where the team can find it. After a few months this becomes the most valuable thing you own from the whole exercise, because it encodes what worked in your context rather than in a tutorial.",
        ],
      },
      {
        heading: "What tends to go wrong",
        paragraphs: [
          "The most common failure is not a data breach. It is that the whole thing quietly fades. A workshop happens, people are enthusiastic for a fortnight, and then the pressure of the actual week resumes and everyone reverts.",
          "The second most common is inconsistency: one person produces AI-assisted work of a completely different standard and voice from their colleague, and the team's output stops being recognisable as coming from one organisation.",
          "Both are solved the same way. Write down what was agreed, and check a month later whether it is being used.",
        ],
      },
      {
        heading: "A reasonable first month",
        paragraphs: [
          "Week one: list the work that repeats. Not what you wish you did, what actually filled the week.",
          "Week two: pick two tasks from the useful-and-low-stakes pile and have the team do them with AI, together, on real examples.",
          "Week three: write the one-page list of what never goes in, and name the person to ask about edge cases.",
          "Week four: collect what worked into a shared place, and agree who keeps it current.",
          "That is a month, it costs nothing but attention, and it puts you ahead of most organisations who are still describing AI as a priority without anyone having decided anything.",
        ],
      },
    ],
  },
  {
    slug: "how-to-build-ai-workflows-for-teams",
    title: "How to turn repetitive team work into practical AI workflows",
    description:
      "Finding the work that repeats every week, and turning it into something the whole team reuses rather than a one-off prompt.",
    audience: "workplace",
    date: "2026-08-31",
    readTime: "7 min",
    seoTitle: "Turn Repetitive Team Work into AI Workflows",
    sections: [
      {
        paragraphs: [
          "There is a large difference between a person who uses AI well and a team that has a workflow. The first is one colleague being unusually productive. The second is a repeatable thing anyone can pick up, which survives that colleague going on leave.",
          "Almost everyone stops at the first. Here is how to get to the second.",
        ],
      },
      {
        heading: "Find the work that actually repeats",
        paragraphs: [
          "Ask the team to write down everything they did last week that they will do again this week. Not the interesting projects, the recurring plumbing: the weekly report, the standard client update, the meeting notes, the same three types of email.",
          "Two things usually surprise people. The recurring work is a larger share of the week than anyone thought, and different people are doing the same task in noticeably different ways.",
          "That second observation is where the value is. Where two people have different methods for the same task, one is usually better, and nobody has ever compared them.",
        ],
      },
      {
        heading: "Pick the boring one first",
        paragraphs: [
          "The temptation is to start with the most interesting task. Start with the most frequent and least contentious one instead, because you are building the team's confidence in the method as much as solving the task.",
          "Good first candidates: turning meeting notes into decisions and actions, drafting a recurring status update, summarising a long document to a standard shape, converting a rough brief into a structured outline.",
          "Bad first candidates: anything client-facing that is politically sensitive, anything requiring judgement about people, anything where the current process is already contested.",
        ],
      },
      {
        heading: "Build it from a good example, not from theory",
        paragraphs: [
          "Take the best existing version of the output, one your team already agrees is good, and work backwards. What does it contain, in what order, in what tone, and what does it deliberately leave out?",
          "That description is most of the workflow. The prompt is just that description written down, plus the source material. Teams that skip this step end up prompting for a generic version of the document rather than their version.",
        ],
      },
      {
        heading: "Write down what good looks like",
        paragraphs: [
          "A workflow that only produces a draft is half a workflow. The other half is the check.",
          "For each one, agree what must be true before the output leaves the team. Figures verified against source. Names and titles correct. Nothing asserted that we cannot support. Tone matches how we write.",
          "Attach the checks to the workflow itself, so the person using it in three months has both parts.",
        ],
      },
      {
        heading: "Put it where the work happens",
        paragraphs: [
          "A workflow in someone's personal notes is not a team workflow. It needs a shared location, a name people will search for, and one line at the top saying what it is for and when not to use it.",
          "Name workflows after the task, not the tool. What survives a change of tool is the description of the work; what does not is anything tied to a particular interface that will look different next year.",
        ],
      },
      {
        heading: "Review after a month, honestly",
        paragraphs: [
          "A month is long enough for reality to intervene. Ask which workflows are actually being used, which have been quietly abandoned, and why.",
          "Abandonment is information, not failure. Usually it means the workflow was built for how the work was described rather than how it is done. Fix it or delete it. A library full of unused workflows teaches people that the library is not worth checking.",
        ],
      },
      {
        heading: "What this looks like with us",
        paragraphs: [
          "This is the core of the AI Workflow Bootcamp: discovery on your real work, live sessions where the team builds workflows on their own tasks, and a 30-day clinic afterwards, because the month after a workshop is where adoption is usually won or lost.",
          "The article above is the method. You can run it yourselves, and some teams should. What an outside facilitator mostly adds is the willingness to ask why two people do the same task differently, which is an awkward question to ask your own colleagues.",
        ],
      },
    ],
  },
  {
    slug: "ai-for-teachers-kenya",
    title: "AI for teachers in Kenya: practical uses beyond lesson planning",
    description:
      "Lesson plans are the obvious use and the least interesting one. The bigger wins are in feedback, differentiation and the administrative load.",
    audience: "educators",
    date: "2026-08-31",
    readTime: "8 min",
    seoTitle: "AI for Teachers in Kenya: Beyond Lesson Plans",
    sections: [
      {
        paragraphs: [
          "Every introduction to AI for teachers starts with lesson planning, and there is a reason: it is the most visible part of the job and the easiest to demonstrate. It is also, in our experience, not where most of the time goes.",
          "TSC and Microsoft Elevate now offer free AI pathways for TSC-employed teachers, aligned to TPD and KePTS. If your staff are eligible, use them. What follows is about the uses that come after the introduction, and where the hours actually sit.",
        ],
      },
      {
        heading: "Feedback, which is where the hours go",
        paragraphs: [
          "Marking a class set of extended responses is the single largest recurring block in most teachers' weeks, and the quality of feedback usually degrades as the pile shrinks. Not because the teacher stops caring, but because it is the fortieth script.",
          "The useful pattern is not to have AI mark the work. It is to have it help you write feedback faster once you have judged the work yourself. You decide the grade and the two things this learner needs to do differently; the tool helps you express that clearly, at length, and in the same voice for script forty as for script one.",
          "The line matters. Judgement stays with the teacher, expression gets assistance. Cross that line and you are grading learners with a tool that cannot understand what it read.",
        ],
      },
      {
        heading: "Differentiation, which is usually the thing that gets dropped",
        paragraphs: [
          "Most teachers know that a class of fifty contains learners who need the same content at three different levels. Most also know that producing three versions of a worksheet is not realistic on a Tuesday night.",
          "This is the strongest genuine use we see. Take the resource you already made, and produce a simplified version, an extended version, and a version with the reading level lowered but the concepts intact. It is a few minutes rather than a few hours, and it is work that was previously not happening at all.",
          "The check is the same as always: read all three before they reach learners. A simplified version can quietly lose the point of the lesson.",
        ],
      },
      {
        heading: "The administrative layer nobody trained you for",
        paragraphs: [
          "Reports to parents. Departmental returns. Minutes. Letters home about a trip. Schemes of work reformatted for a template that changed. None of this is teaching, and all of it consumes teaching time.",
          "Comment banks for reports are an obvious case. A teacher who has decided what to say about a learner can get twenty ways to say it well, then choose and adapt. The risk is producing generic comments that could describe anyone, which parents notice immediately. Feed in the specific observation and the tool has something real to work with.",
        ],
      },
      {
        heading: "Explaining the same idea five different ways",
        paragraphs: [
          "The hardest part of teaching a concept is that the explanation which works for most of the class fails for a few, and inventing a fourth analogy on the spot is difficult.",
          "Asking for several explanations of the same concept at different levels of abstraction, before the lesson, gives you options in your pocket. This is preparation, not delivery, and it is one of the few uses where the tool is genuinely adding something a busy teacher could not easily produce alone.",
        ],
      },
      {
        heading: "What learner data means for all of this",
        paragraphs: [
          "None of the above requires putting a named learner into a public tool, and none of it should.",
          "Kenya's Data Protection Act 2019 treats personal data seriously, and children's data more so. Learner names, marks tied to individuals, medical or behavioural notes, and anything from a file should not be pasted into a consumer AI account.",
          "The workable version is to anonymise. Learner A. A learner who consistently does this. The advice you get back is identical, because the tool was never using the name.",
        ],
      },
      {
        heading: "What a school should decide, not each teacher",
        paragraphs: [
          "The pattern we see most often is that individual teachers work this out privately and inconsistently, so two classrooms in the same corridor have completely different practices and neither has been discussed.",
          "Four things are better decided at institution level: which tools staff may use and on which accounts, what learner information never goes in, what teachers tell learners about their own AI use, and what learners are permitted to do. A department that has agreed those four can move quickly. One that has not will keep having the same argument.",
        ],
      },
      {
        heading: "Where AkiliNest fits",
        paragraphs: [
          "We build the institutional layer: the readiness audit, the integration playbook, and hands-on cohorts where teachers work on their own schemes of work rather than on demonstration material. We work with schools in Nairobi and across Kenya, including private and international schools whose staff sit outside the TSC scheme.",
          "If your teachers are eligible for the free TSC pathways, start there. What they will not do is get your department into one room agreeing how your school handles this. That part still has to happen.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-ai-bootcamp-for-kids-nairobi",
    title: "How parents can choose an AI bootcamp for their child",
    description:
      "The questions worth asking any programme before you enrol, including ours.",
    audience: "parents",
    date: "2026-08-31",
    readTime: "6 min",
    seoTitle: "How to Choose an AI Bootcamp for Your Child",
    sections: [
      {
        paragraphs: [
          "Holiday programmes advertising AI for children have multiplied quickly in Nairobi, and the marketing has converged. Creativity. Future skills. Coding. It is genuinely difficult to tell from a flyer whether a programme is any good.",
          "These are the questions we would ask, and we have tried to write them so they are useful whichever programme you choose.",
        ],
      },
      {
        heading: "What will my child have made by the last day?",
        paragraphs: [
          "A programme that knows what it is doing answers this specifically: a finished story, a working prototype, a research poster. A weaker one answers with feelings, saying your child will be inspired or exposed to technology.",
          "Finished work matters because a child who has completed something can explain it, and explaining it is where the learning consolidates. Exposure without production leaves nothing behind by the new term.",
        ],
      },
      {
        heading: "Does the child think first, or prompt first?",
        paragraphs: [
          "This is the question we care most about, and we will declare our bias plainly: it is the whole basis of how we teach.",
          "There is a real difference between a session where children type a request and collect whatever comes back, and one where they form their own idea, put it in their own words, and then use AI to challenge or extend it. The first produces children who are fast at getting output. The second produces children who can tell you why they made the choices they made.",
          "Ask for a concrete example of a session. The answer will tell you which one you are buying.",
        ],
      },
      {
        heading: "How many children per facilitator, and what ages together?",
        paragraphs: [
          "Group size determines how much attention any child gets, and it is the most common place a low price is coming from.",
          "Age banding matters as much. A nine-year-old and a fifteen-year-old need genuinely different work. A programme running one set of material for every age is designing for the middle.",
        ],
      },
      {
        heading: "What accounts will my child use, and what happens to their work?",
        paragraphs: [
          "Most AI tools have minimum age requirements and most were not built with children in mind. It is reasonable to ask which tools will be used, whether your child needs an account, whether anything they create or upload is retained, and what supervision looks like while they are using them.",
          "A programme that has thought about this will answer straightforwardly. One that has not will be vague, and vagueness is the answer.",
        ],
      },
      {
        heading: "What comes home to me?",
        paragraphs: [
          "You will want to continue the conversation after it ends, and you cannot do that if you do not know what happened.",
          "The good programmes send something to the parent as well as the child: the work itself, a note on what was covered, or suggestions for what to ask about. Not a certificate. Something you can actually use at the dinner table.",
        ],
      },
      {
        heading: "How AkiliNest answers these",
        paragraphs: [
          "Our creative AI bootcamps run during the school holidays in Nairobi, for young people from age 10 to Form 4 leavers, in three age stages: Explorers, Builders and Innovators. The next bootcamps will be in 2027. Dates are not set yet. Ask us, or take [private classes online or at home](/private-ai-tutor-nairobi).",
          "Every session follows the same cycle: the child forms an idea and writes it in their own words, then brings AI in to critique and expand it, then presents work they can defend without the tool in front of them. Each stage produces finished work, from illustrated stories at Explorers to real prototypes at Builders and Innovators.",
          "For fees, group sizes and what a particular stage covers, message us on WhatsApp at 0702 820 845 or use the contact page, and ask us the questions above. If our answers are not specific, that tells you something too.",
        ],
      },
    ],
  },
];

export function findInsight(slug: string): InsightPost | undefined {
  return insights.find((post) => post.slug === slug);
}
