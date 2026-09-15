# AkiliNest blog syndication kit

Copies of every AkiliNest blog post, ready to republish on other platforms so
the articles exist beyond akilinest.co.ke and point readers back to the site.
Regenerate after editing posts: `node scripts/export-syndication.mjs` from
`akilinest-source/artifacts/akilinest`.

Every link back to the site carries UTM tags, so Google Analytics shows which
platform each visitor came from.

## Where each file goes

| Platform | File | How |
|---|---|---|
| **Medium** | none needed | Profile → Stories → **Import a story** → paste the akilinest.co.ke/blog URL. Medium copies the article and marks akilinest.co.ke as the original (canonical) automatically. |
| **Substack** | `medium-substack.md` | New post → paste. In post settings, set the canonical URL to the akilinest.co.ke link at the top of the file. |
| **Blogger / WordPress.com** | `blogger.html` | New post → HTML view → paste. |
| **LinkedIn articles, Facebook page** | `linkedin-facebook-excerpt.md` | Paste as an article or post. It is the first part of the article with a "read the full guide" link: LinkedIn cannot mark a canonical, so a full copy there could outrank the original. |

## Pace

One or two posts a week, not all ten on one day. Spread out, each one is a
fresh mention of AkiliNest; dumped at once they read as a content farm.

## Posts, newest first

- 2026-09-15: [The UAE Made AI a School Subject From Kindergarten. What Should Kenyan Children Be Learning?](https://akilinest.co.ke/blog/uae-ai-school-subject-kindergarten-kenya) → `uae-ai-school-subject-kindergarten-kenya/`
- 2026-09-13: [What Is AI Literacy for Kids? The New International Framework, Explained for Kenyan Parents](https://akilinest.co.ke/blog/ai-literacy-framework-explained-for-parents) → `ai-literacy-framework-explained-for-parents/`
- 2026-07-28: [“I Want to Be a YouTuber”: The Skills Hiding Behind Your Child’s Dream](https://akilinest.co.ke/blog/my-child-wants-to-be-a-youtuber) → `my-child-wants-to-be-a-youtuber/`
- 2026-07-14: [Children Are Adopting AI Three Times Faster Than Adults. What UNICEF’s Findings Mean for Kenyan Parents](https://akilinest.co.ke/blog/unicef-children-adopting-ai-faster-than-adults) → `unicef-children-adopting-ai-faster-than-adults/`
- 2026-07-08: [Thinkers vs Prompters: The New Divide Kenyan Children Face in the AI Era](https://akilinest.co.ke/blog/thinkers-vs-prompters-ai-divide-kenyan-children) → `thinkers-vs-prompters-ai-divide-kenyan-children/`
- 2026-07-01: [What Singapore Is Teaching Children About AI, and What Kenyan Parents Can Take From It](https://akilinest.co.ke/blog/what-singapore-teaches-children-about-ai) → `what-singapore-teaches-children-about-ai/`
- 2026-06-12: [What Age Should Kids Start Learning AI?](https://akilinest.co.ke/blog/what-age-should-kids-start-learning-ai-akilnest) → `what-age-should-kids-start-learning-ai-akilnest/`
- 2026-06-11: [Holiday Camps in Nairobi 2026: How to Choose One That Builds Real Skills](https://akilinest.co.ke/blog/top-5-holiday-camps-nairobi-2026-future-skills) → `top-5-holiday-camps-nairobi-2026-future-skills/`
- 2026-06-01: [How to Help Your Child Think Creatively with AI (Without Letting AI Do the Thinking)](https://akilinest.co.ke/blog/how-to-help-child-think-creatively-with-ai) → `how-to-help-child-think-creatively-with-ai/`
- 2026-03-06: [The Best AI Tools for Kids' Learning, by Age (and the Ones to Avoid)](https://akilinest.co.ke/blog/best-ai-tools-kids-learning) → `best-ai-tools-kids-learning/`
- 2026-03-02: [Is My Kid Cheating with AI? A Nairobi Parent's Guide to Academic Integrity](https://akilinest.co.ke/blog/is-my-kid-cheating-with-ai) → `is-my-kid-cheating-with-ai/`
- 2026-03-01: [Is AI Safe for My Child? A Nairobi Parent's Guide to ChatGPT, Chatbots and Supervision](https://akilinest.co.ke/blog/is-chatgpt-safe-for-my-child) → `is-chatgpt-safe-for-my-child/`
- 2026-02-22: [Parenting in the Digital Age in Africa: A Practical Playbook for Nairobi Families](https://akilinest.co.ke/blog/parenting-digital-age-africa) → `parenting-digital-age-africa/`
- 2026-02-11: [CBC Added Digital Literacy. But Who Is Teaching Kids to Question the Algorithm?](https://akilinest.co.ke/blog/cbc-digital-literacy-question-algorithm) → `cbc-digital-literacy-question-algorithm/`
- 2026-02-06: [What Should a Holiday Programme in Nairobi Actually Give Your Child?](https://akilinest.co.ke/blog/kes-investment-future-proof-mind) → `kes-investment-future-proof-mind/`
- 2026-02-01: [The One Skill Your Child Needs Before 2030 (It's Not What Schools Teach)](https://akilinest.co.ke/blog/future-skills-2030-one-skill) → `future-skills-2030-one-skill/`
