// Concept rows: name|difficulty(1-3)|one-line meaning
const RAW={
"Fundamentals":`Value Proposition|1|The clear reason a customer should pick you instead of something else.
Marketing Mix|1|The main choices you control: product, price, place and promotion.
Needs vs Wants|1|A need is something required; a want is the specific way someone likes to meet it.
Target Market|1|The group of people a business most wants to serve.
Marketing Objective|1|A specific result marketing is trying to reach, with a deadline.
7Ps|2|The marketing mix plus people, process and physical evidence, often used for services.
Business Model|2|How a business creates value and earns money from it.
Market Saturation|2|When most likely buyers already have the product, so growth gets harder.
Perceived Value|2|How much something feels worth to the buyer.`,
"Branding":`Brand Recall|1|Remembering a brand without being shown it.
Brand Recognition|1|Knowing a brand when you see or hear it.
Brand Identity|1|The things a brand chooses to show: name, logo, colors, style and voice.
Brand Voice|1|The consistent personality in the way a brand writes and speaks.
Brand Personality|1|The human traits people connect with a brand.
Brand Positioning|2|The place you want your brand to hold in a customer's mind compared with others.
Brand Equity|2|The extra value a product gets because of the brand name on it.
Brand Loyalty|1|When customers keep choosing the same brand.
Brand Associations|2|The ideas and feelings that come to mind with a brand.
Brand Architecture|3|How a company organises its many brands and products.
Rebranding|2|Changing how a brand looks, sounds or is understood.`,
"Consumer Psychology":`Social Proof|1|People look at what others do to decide what to do.
Anchoring|2|The first number you see shapes how you judge later numbers.
Scarcity Effect|1|Things can seem more valuable when they are limited.
Loss Aversion|2|Losing something usually feels stronger than gaining the same thing.
Emotional Buying|1|Choosing mainly because of feelings, then explaining it with reasons.
Decoy Effect|3|A less attractive third option changes which of the other two people pick.
Mere Exposure Effect|2|Seeing something often can make people like it more.
Choice Overload|2|Too many options can make deciding harder.
Post-Purchase Doubt|2|Worry after buying that the choice was wrong.`,
"Research":`Customer Insight|2|A deeper truth about why people act, which you can act on.
Primary Research|1|New information you collect yourself.
Secondary Research|1|Information someone else already collected.
Qualitative Research|2|Research about reasons and feelings, in words.
Quantitative Research|2|Research about amounts, in numbers.
Focus Group|1|A guided discussion with a small group of people.
Leading Question|1|A question that pushes people toward an answer.
Market Sizing|3|Estimating how big a market is.
Sample Bias|3|When the people you asked do not represent the people you care about.`,
"Strategy":`Market Segmentation|1|Splitting a market into groups with something important in common.
Targeting|1|Choosing which groups to focus on.
Differentiation|1|Being different in a way customers care about.
Competitive Advantage|2|Something that helps you win and is hard to copy.
Go-to-Market Plan|2|The plan for bringing a product to buyers.
Market Penetration|2|Selling more of a current product in a current market.
Buyer Persona|1|A short profile of a typical customer, based on research.
Blue Ocean Strategy|3|Creating new market space instead of fighting over a crowded one.`,
"Advertising":`Advertising Hook|1|The first moment of an ad that makes you stop and pay attention.
Call to Action|1|The words that tell people what to do next.
Reach|1|How many different people saw something.
Frequency|1|How many times, on average, each person saw it.
Media Planning|2|Deciding where and when ads will appear.
Creative Testing|2|Comparing ad versions to learn what works.
Ad Fatigue|2|People respond less after seeing the same ad too often.
Share of Voice|3|Your portion of all the advertising or talk in your category.`,
"Creative Strategy":`Creative Brief|1|A short document that tells creatives the problem, audience and goal.
Big Idea|2|One central thought that can hold a whole campaign together.
Moodboard|1|A collection of images that shows a visual direction.
Visual Hierarchy|2|Arranging design so the most important thing is seen first.
Art Direction|2|Guiding how an idea looks and feels.
Single-Minded Proposition|3|The one most important thing an ad should communicate.`,
"Content":`Content Pillar|1|A main topic your content keeps returning to.
Editorial Calendar|1|A schedule of what to publish and when.
Evergreen Content|1|Content that stays useful for a long time.
Content Repurposing|1|Turning one piece of content into other formats.
Brand Storytelling|2|Using stories to show what a brand stands for.
Content Distribution|2|Getting content in front of the right people.`,
"Digital":`SEO|1|Improving a website so it can be found in unpaid search results.
Search Intent|2|What a person is really trying to do when they search.
Pay-Per-Click|1|Advertising where you pay when someone clicks.
Landing Page|1|A page built to get a visitor to do one thing.
Email Segmentation|2|Sending different emails to different groups.
Affiliate Marketing|2|Paying partners for results they bring.
Retargeting|2|Showing ads to people who interacted with you before.`,
"Social Media":`Engagement Rate|1|How much people interact, compared with how many saw or follow.
Community Management|1|Looking after conversations and relationships with your audience.
Social Listening|2|Studying what people say online to learn from it.
Micro-Influencer|1|A creator with a smaller, usually focused audience.
User-Generated Content|1|Content made by customers or fans.
Platform Algorithm|2|Rules a platform uses to decide what each person sees.`,
"PR":`Press Release|1|An official announcement written for journalists.
Earned Media|1|Attention you did not buy, such as news coverage or word of mouth.
Reputation Management|2|Protecting and improving how people see an organisation.
Crisis Communication|3|Communicating clearly when something serious goes wrong.
Stakeholder|2|Anyone who affects or is affected by an organisation.`,
"Product Marketing":`Product-Market Fit|2|When a product meets a real, strong demand in a market.
Feature vs Benefit|1|A feature is what it has; a benefit is what that does for you.
Product Messaging|2|The key words and points used to explain a product.
Soft Launch|2|Releasing to a limited group before the full launch.
Price Skimming|3|Starting with a high price and lowering it later.`,
"Customer Experience":`Customer Journey|1|The steps a person goes through with a brand, from noticing to after buying.
Touchpoint|1|Any moment a customer comes into contact with a brand.
Customer Retention|1|Keeping existing customers.
CRM|2|A system and approach for managing customer relationships.
Customer Lifetime Value|3|What a customer is expected to be worth over the whole relationship.
Churn Rate|2|The share of customers who leave in a period.`,
"Analytics":`KPI|1|A key number that shows if you are moving toward a goal.
Conversion Rate|1|The percentage of people who take the action you want.
A/B Testing|2|Showing two versions to similar groups to compare results.
ROI|2|How much you gained compared with what you spent.
ROAS|2|Revenue earned for each unit of money spent on ads.
Attribution|3|Deciding which marketing touches get credit for a result.
Vanity Metric|1|A number that looks good but does not guide decisions.`,
"Sales":`Sales Funnel|1|A picture of how many people move from interest to purchase.
Lead Qualification|2|Checking whether a possible customer is a good fit.
Prospecting|1|Searching for possible new customers.
Sales Enablement|3|Giving salespeople the content and tools they need.`,
"E-commerce & Retail":`Cart Abandonment|1|Adding items to an online cart and leaving without buying.
Merchandising|2|Choosing how products are displayed and promoted to sell.
Cross-Selling|1|Suggesting an extra, related item.
Upselling|1|Suggesting a better or bigger version.`,
"Events":`Brand Activation|1|An action or experience that gets people involved with a brand.
Sponsorship|1|Paying to be linked with an event, team or cause.
Experiential Marketing|2|Letting people experience a brand directly.`,
"Global":`Localization|1|Adapting marketing to fit a local language and culture.
Cultural Adaptation|2|Changing ideas so they make sense and show respect locally.
Glocalization|3|Keeping a global core while adapting locally.`,
"Operations":`Marketing Budget|1|The money planned for marketing and how it is divided.
Marketing Calendar|1|A timeline of campaigns and tasks.
Marketing Operations|3|The processes, tools and data that keep marketing running.`,
"Emerging":`Marketing Automation|2|Software that sends or manages marketing tasks using rules.
Personalization|1|Changing what someone sees to suit them.
Community-Led Growth|3|Growing a business with help from an active user community.
Creator Economy|2|People earning money from content and audiences.
Neuromarketing|3|Using brain and body measures to study responses to marketing.`
};

// Full lessons: [what, whyExists, whyMatters, how, business, examples, scenario, related, mistakes, question, options, answerIndex, explanation, challenge]
const LESSONS={
"Value Proposition":["A value proposition is a short, clear promise: who something is for, what problem it solves, and why it is a better choice.","People have many choices. They need a quick reason to care about one of them.","It guides ads, websites, sales talks and product decisions. If it is unclear, everything built on it is unclear.","1. Name the customer.\n2. Name their problem.\n3. Say the result you give.\n4. Say what makes your way different.\n5. Check that you can prove it.","A food delivery app might talk about speed to busy office workers, and about low fees to students.","IKEA: well-designed furniture at lower prices, partly because customers often assemble it themselves.\nCanva: lets people without design training make designs using templates.","You sell lunch boxes to office workers. Weak: 'Great food.' Better: 'A home-style lunch at your desk in 30 minutes, for people with no time to cook.'","Brand Positioning, Differentiation, Feature vs Benefit","It is not a slogan. A slogan is a catchy line; a value proposition explains the reason to buy.\nTrying to please everyone makes it vague.","Which is the strongest value proposition?",["We are the best gym.","A 30-minute guided workout for busy parents, with childcare on site.","Fitness. Energy. Life."],1,"It names who it is for, what they get, and a clear difference.","Write one sentence: For [who], who struggle with [problem], we offer [solution] that [difference]."],
"Brand Recall":["Brand recall is when a brand comes to your mind without seeing it. Someone says 'soft drink' and you name one.","Buyers often think of a few options from memory before they search or shop.","A brand that is not remembered may never be considered.","Memory grows through repeated, consistent signals (a color, sound or phrase) linked to a buying situation.","Marketers measure it by asking: 'Name the brands you know in this category.' This is called unaided recall (no hints).","McDonald's: its short sound logo and golden arches are repeated for years.\nKitKat: 'Have a break' links the product to a moment.","A new Cairo coffee shop wants people to think of it at 8 a.m. It uses one color, one phrase about morning starts, and keeps them for months.","Brand Recognition, Mere Exposure Effect, Brand Associations","Recall is not recognition. Recognition happens when you SEE the brand; recall happens from memory.\nChanging your style every month weakens memory.","You ask people to name any phone brand, with no list. What are you testing?",["Brand recognition","Brand recall","Conversion rate"],1,"No hints are given, so people must pull the name from memory.","Ask three people to name the first brand they think of for shampoo, bank and snack. Write why you think each came up."],
"Market Segmentation":["Segmentation means splitting a large group of possible buyers into smaller groups that share something important.","Different people have different needs. One message rarely fits all.","It helps you spend money on the right people with the right offer.","Common ways: where people are (geographic), who they are (demographic), how they live and what they value (psychographic), and what they do (behavioral). Then check each group is large enough and reachable.","A bank may offer different products to students, new parents and small business owners.","Nike: offers products and content for different sports.\nSpotify: has separate plans such as Individual, Student and Family.","A gym finds two groups: students wanting cheap evenings, and professionals wanting fast morning classes. It builds a different offer for each.","Targeting, Buyer Persona, Brand Positioning","Age alone rarely explains why people buy.\nSegmentation divides; targeting chooses.","Grouping customers by how often they buy is which kind?",["Geographic","Demographic","Behavioral"],2,"Buying frequency is something people do.","Pick a product you use. Describe two very different groups who buy it and what each cares about."],
"Social Proof":["Social proof is when people use other people's actions or opinions to help them decide.","When we are unsure, others' choices feel like a useful clue.","It can reduce doubt, especially for new or costly purchases.","Reviews, ratings, customer stories, numbers of users and expert opinions. It works better when it is honest, specific and from people like the buyer.","Online shops show reviews and photos from buyers.","Amazon: customer ratings and written reviews.\nTripAdvisor: traveller reviews help people compare hotels.","A new bakery asks real first customers for comments and shows them, with permission, near the counter.","User-Generated Content, Micro-Influencer, Post-Purchase Doubt","Fake reviews are dishonest and can break laws and trust.\nA big number means little if people do not trust it.","Which is the most useful honest social proof?",["'Everyone loves us!'","A named customer describing a specific result, shared with permission","Reviews you wrote yourself"],1,"Specific, real and permitted evidence is believable.","Find one product page. List every kind of social proof and say which one convinces you most, and why."],
"Brand Positioning":["Positioning is the place you want a brand to hold in a customer's mind compared with other choices.","People simplify markets: 'the safe one', 'the cheap one', 'the creative one'.","It decides what you say, what you refuse to say, and who you compete with.","Choose the audience, the category, one meaningful difference and the proof. Format: For [audience], [brand] is the [category] that [difference] because [proof].","A hotel may position itself for quiet business travel rather than party holidays.","Volvo: long linked with safety.\nIKEA: affordable design for many homes.","Two juice brands: one positions around 'fresh today' and shows daily delivery; another around 'fun flavors' for teenagers.","Differentiation, Value Proposition, Brand Associations","Saying it is not enough; the experience must prove it.\nPositioning is not a logo.","Positioning mainly lives in...",["The logo file","The customer's mind, compared with alternatives","The company budget"],1,"You can aim for it, but customers form it.","Choose two competing brands. Describe each one's position in one sentence."],
"Advertising Hook":["A hook is the first words, image or sound of an ad that makes someone stop and pay attention.","People scroll and skip quickly.","If the opening fails, the rest of the message may never be seen.","Common hooks: a familiar problem, a question, a surprising picture, a clear result. It must connect honestly to the offer.","Short video ads often show the problem in the first seconds.","Old Spice (2010): a confident man speaks directly to women watching.\nApple 'Shot on iPhone': striking photos lead to the camera message.","Selling a desk lamp to students. Hook: 'Still studying under your phone light?'","Call to Action, Creative Testing, Big Idea","Clickbait (a misleading hook) gets attention but loses trust.\nA clever hook unrelated to the product is forgettable.","A good hook should...",["Shock people with something unrelated","Earn attention and lead naturally to the offer","List every feature"],1,"Attention only helps if it leads to the message.","Write three hooks for a water bottle: a question, a problem and a result."],
"Feature vs Benefit":["A feature is something a product has. A benefit is the good thing that gives the person.","Makers think about parts; buyers think about their own lives.","Benefits help people see why a feature matters.","Take a feature and ask 'So what?' until you reach a result the customer cares about.","A phone page may pair battery size with 'lasts through your day', if testing supports it.","Apple's original iPod: '1,000 songs in your pocket' explained storage as a benefit.","An ERP system feature: one shared stock record. Benefit: sales staff can check availability before promising delivery.","Value Proposition, Product Messaging, Customer Insight","Do not invent benefits you cannot support.\nSome expert buyers still need the exact features.","Which is a benefit?",["Waterproof zipper","Your laptop stays dry on a rainy commute","Made of nylon"],1,"It describes the result for the person.","Pick an object near you. Turn three features into benefits."],
"Conversion Rate":["Conversion rate is the percentage of people who do the thing you want, such as buy or sign up. That action is a 'conversion'.","Businesses need to know how well attention turns into action.","It shows where people drop away and whether changes help.","Conversions divided by visitors, times 100. Example: 5 purchases from 200 visitors = 2.5%.","An online shop compares conversion before and after simplifying checkout.","Example (invented): a course page gets 1,000 visits and 30 sign-ups, so 3%.","Many people reach your checkout but leave. You check surprise delivery costs and show them earlier, then compare.","A/B Testing, Cart Abandonment, KPI","A higher rate is not always more profit.\nComparing different audiences can mislead.","20 sign-ups from 400 visitors is...",["5%","20%","2%"],0,"20 / 400 x 100 = 5.","Draw the steps to buy something online. Mark where you might quit and why."],
"Customer Journey":["The customer journey is the path from first noticing a need or brand to buying, using and maybe returning.","Buying often takes several steps, and each can go wrong.","It helps you give the right help at the right moment.","Common stages: awareness, consideration, purchase, use, loyalty. For each, note actions, questions, feelings and touchpoints.","A clinic may map search, booking, visit and follow-up.","Starbucks: app ordering, pickup and rewards are connected touchpoints.","A furniture buyer sees a video, compares prices, visits a showroom, waits for delivery. A late delivery damages the whole experience.","Touchpoint, Sales Funnel, Customer Retention","Real journeys are not always a straight line.\nThe journey does not end at payment.","Which belongs to the journey?",["Only the ad","Only payment","Everything from first noticing to after-use"],2,"The journey covers the whole relationship.","Map your last purchase in five steps. Add one feeling to each."],
"Creative Brief":["A creative brief is a short guide for the people making a campaign.","Without it, teams may solve different problems.","It focuses ideas and gives a fair way to judge them.","Include: background, objective, audience, insight, main message, proof, tone, channels, budget and deadline. An insight is a useful truth about people.","Agencies and in-house teams use briefs before designing.","Example (invented): objective: get first-year students to try a study app; message: start with just ten minutes.","A manager asks for 'something viral'. You rewrite it with an audience, a goal and one message.","Big Idea, Customer Insight, Single-Minded Proposition","A brief is not a long report.\nMany main messages mean no main message.","A brief should have...",["One clear main message","Every possible message","Only colors"],0,"Focus helps creative work.","Write a five-line brief for a campaign encouraging people to carry reusable bags."]
};

const CASES=[
{t:"New Coke",tag:"Unsuccessful · Drinks · 1985",f:[["Background","Coca-Cola was a long-established soft drink brand."],["Challenge","Pepsi was a strong competitor and Coke was losing ground."],["Audience","Cola drinkers, especially in the US."],["Objective","Win back preference with a new formula."],["Insight used","Taste tests favoured a sweeter formula."],["Idea and execution","In April 1985 the company replaced the original formula."],["Results","Strong public backlash. The original returned within about three months as Coca-Cola Classic."],["Lesson","A taste test does not measure emotional attachment. Research the whole question."]],s:[["Coca-Cola Company history","https://www.coca-colacompany.com/about-us/history/new-coke-the-most-memorable-marketing-blunder-ever"],["HISTORY","https://www.history.com/news/why-coca-cola-new-coke-flopped"]]},
{t:"Dove: Real Beauty",tag:"Successful, also debated · Personal care · 2004",f:[["Background","Dove is a Unilever personal care brand."],["Challenge","Stand out in a category full of similar beauty promises."],["Audience","Women who did not see themselves in typical beauty ads."],["Objective","Give the brand a more meaningful position."],["Insight","Narrow beauty ideals left many women feeling excluded."],["Idea and execution","Ads featured women who were not typical professional models and invited discussion about beauty."],["Results","Widely discussed and long running. Critics also questioned it, since Unilever owned brands with very different messages."],["Lesson","A human truth can position a brand, but people will test whether the company is consistent."]],s:[["Overview and criticism (Wikiwand)","https://wikiwand.com/en/Dove_Campaign_for_Real_Beauty"]]},
{t:"Pepsi protest ad",tag:"Unsuccessful · Drinks · 2017",f:[["Background","Pepsi is a global soft drink brand."],["Challenge","Connect with young audiences."],["Audience","Young consumers."],["Objective","Link the brand with unity."],["Insight problem","It treated serious protest as a stylish backdrop."],["Execution","An ad showed Kendall Jenner leaving a photo shoot, joining a march and handing a police officer a Pepsi."],["Results","Heavy criticism. Pepsi pulled the ad and apologised, saying it had missed the mark."],["Lesson","Do not borrow serious social issues without understanding them. Test with varied voices."]],s:[["NPR","https://www.npr.org/sections/thetwo-way/2017/04/05/522750764/after-uproar-pepsi-halts-rollout-of-controversial-protest-themed-ad"]]},
{t:"Old Spice: The Man Your Man Could Smell Like",tag:"Successful · Personal care · 2010",f:[["Background","Old Spice was an older men's grooming brand."],["Challenge","Feel relevant against other body wash brands."],["Audience","Men, and also women who often influenced or made the purchase."],["Objective","Get attention and consideration for the body wash."],["Insight","Speaking to couples could start a conversation about what men use."],["Idea and execution","A confident, absurd direct-to-camera performance, later followed by personalised online video replies. Agency: Wieden+Kennedy."],["Results","It became a widely shared, award-winning campaign. Sales effects are harder to separate from other promotions."],["Lesson","Know who influences the purchase, and give people something fun to respond to."]],s:[["Wieden+Kennedy","https://wk.com/work/old-spice-smell-like-a-man-man"],["Wikipedia","https://en.wikipedia.org/wiki/The_Man_Your_Man_Could_Smell_Like"]]}
];

// Quiz challenges: [level, title, question, options, answer, why]
const QUIZ=[
[1,"Spot the objective","An ad says: 'Meet our new app. Remember the name!' Main objective?",["Awareness","Retention","Cost cutting"],0,"It introduces the name and asks people to remember it."],
[1,"Choose an audience","A cheap, quick breakfast sold outside a university. Best first audience?",["Students with early classes","Luxury travellers","Everyone"],0,"Their need, location and budget fit."],
[1,"Match the position","Which position fits a brand known for safety in cars?",["Wild party style","Protecting your family","Cheapest paint"],1,"It matches a safety association (think Volvo)."],
[2,"Solve the problem","Many visitors add to cart, few buy. What first?",["Change the logo","Study the checkout for friction such as surprise costs","Buy more ads"],1,"Fix the step where people drop out before sending more people into it."],
[2,"Read the number","An ad earns 3,000 from 1,000 of ad spend. ROAS?",["0.3","3","2,000"],1,"Revenue divided by ad spend. ROAS is not profit."],
[3,"Judge the test","Version B was shown only on weekends, A only on weekdays. Problem?",["Nothing","Timing differs, so the comparison is unfair","B is too short"],1,"A fair A/B test changes one thing and keeps conditions similar."]
];
// Build challenges: [level,title,task,checklist]
const BUILD=[
[1,"Brand personality","Invent a juice shop. Pick three personality traits and write one sentence it would say.",["Three traits that fit together","The sentence sounds like those traits","It suits the audience"]],
[1,"Advertising hook","Write one hook for a phone charger.",["Names a real problem or result","Short enough to read at once","Honest"]],
[2,"Value proposition","Write a value proposition for a home tutoring service.",["Says who it is for","Names the problem","Shows a difference","Could be proven"]],
[2,"Competitor analysis","Pick a real competitor of a business you know. Note its audience, offer, strength, weakness.",["Based on things you can observe","Guesses are labelled","Ends with an opportunity"]],
[3,"Mini campaign","A new library cafe is empty on weekdays. Plan audience, objective, message, channel and measure.",["Objective has a number and date","Message fits the audience","Channel is where they are","Measure matches the objective"]]
];
