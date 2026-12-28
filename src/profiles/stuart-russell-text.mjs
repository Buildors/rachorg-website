export const chapters = [
  {
    "heading": "Eight seconds on a Wednesday",
    "paragraphs": [
      "On Wednesdays Stuart Russell took a box of punched cards on the bus to Imperial College in London. He was still at school. A professor had given him permission to run a chess program on the college computer, and the arrangement came with a severe limit. When he reached the front of the queue he got eight seconds of computer time.",
      "As Russell remembers it, the machine spent roughly five of those seconds reading the cards and getting the program ready to run. That left three seconds to play chess.",
      "It could manage one move. Russell collected the printout, took his cards to the back of the queue and waited for another turn.",
      "Years later an interviewer asked whether the program had ever beaten him. It had never managed it. He had, he conceded, been a pretty good chess player in his youth.",
      "Much of Russell’s early career in artificial intelligence grew out of a difficulty familiar to anyone who has sat over a board with a clock running. There are more moves worth considering than there is time to consider them. How do you decide which ones deserve those three seconds?"
    ],
    "sources": [
      {
        "title": "Stuart Russell on chess and metareasoning, Lex Fridman Podcast 9, opening minutes, transcript",
        "url": "https://lawwu.github.io/transcripts/KsZI5oXBC0k.html"
      },
      {
        "title": "Natalie Wolchover, Concerns of an Artificial Intelligence Pioneer, Quanta Magazine, April 21, 2015",
        "url": "https://www.quantamagazine.org/artificial-intelligence-aligned-with-human-values-qa-with-stuart-russell-20150421/"
      }
    ]
  },
  {
    "heading": "A way out of rugby",
    "paragraphs": [
      "Stuart Russell was born in Portsmouth, England, in 1962. Growing up, he read science fiction, saw *2001: A Space Odyssey* and watched a great many episodes of *Star Trek*. His entry into computing owed something to the timetable at St Paul’s School in London, where he was a boarder. Taking an A-level in computer science at a nearby college would get him out of compulsory rugby.",
      "One of his school projects was a program that learned to play noughts and crosses, the game Americans call tic-tac-toe. The game is small enough for a child to master. His program occupied the college computer for hours, making him, by his own account, deeply unpopular. The chess project followed the next year.",
      "He spent a year working at IBM between school and university. There he met some of the first people he knew who made an intellectual life out of computing. Even so, he regarded AI as a hobby. At Oxford he read physics, graduating with first-class honours in 1982.",
      "The prospect of spending his working life in particle theory had begun to worry him. He asked graduate students, researchers just out of their doctorates and professors what the work was like. He came away with a picture of long years spent getting close enough to the frontier to contribute an idea of his own. And what if the idea made a prediction that nobody could test in his lifetime?",
      "He applied to study theoretical physics at Oxford and Cambridge. Across the Atlantic he tried a different discipline, sending applications in computer science to MIT, Carnegie Mellon and Stanford. He had missed the American deadlines. Stanford agreed to consider him anyway.",
      "Among the faculty members recruiting students there was Douglas Lenat, an optimist even by the standards of a field devoted to creating intelligence. Lenat described a program called Eurisko that could learn new ways of solving problems and improve the methods it used to learn. Russell chose him as his first adviser.",
      "He went on to work with Michael Genesereth, whose idea of a good paper, as Russell recalled it, included a theorem. The two men shared an expansive ambition for what machines might achieve. Genesereth wanted to know exactly which conclusions could be proved along the way.",
      "For his dissertation Russell studied how knowledge a learner already possesses can change what it learns from the next example. A child who has seen a dog, a horse and a sheep comes to a first encounter with a goat with a considerable head start. Much of what the child knows about legs, movement and eating will carry over. Russell used formal logic to investigate the conditions under which a machine could put its earlier knowledge to similar use.",
      "In 1986 he finished his doctorate and joined the computer science faculty at the University of California, Berkeley. He had to decide what an undergraduate ought to know about a field whose senior figures had given him strikingly different views of how it should proceed."
    ],
    "sources": [
      {
        "title": "Russell and Norvig, Artificial Intelligence: A Modern Approach, fourth global edition, preface, acknowledgments and author biographies, PDF",
        "url": "https://people.eecs.berkeley.edu/~russell/aima/global-Preface.pdf#page=10"
      },
      {
        "title": "Natalie Wolchover, Concerns of an Artificial Intelligence Pioneer, Quanta Magazine, April 21, 2015",
        "url": "https://www.quantamagazine.org/artificial-intelligence-aligned-with-human-values-qa-with-stuart-russell-20150421/"
      },
      {
        "title": "Stuart Russell, Defining Intelligence, Edge conversation, 2017",
        "url": "https://www.edge.org/conversation/stuart_russell-defining-intelligence"
      },
      {
        "title": "UC Berkeley, Department of Electrical Engineering and Computer Sciences, Stuart J. Russell, current faculty listing",
        "url": "https://www2.eecs.berkeley.edu/Faculty/Homepages/russell.html"
      }
    ]
  },
  {
    "heading": "The question inside the chess clock",
    "paragraphs": [
      "A chess player studies a promising sacrifice. Ten minutes later the player sees how to recover the lost piece. Was spending those ten minutes a good decision? That depends in part on what else the player could have examined and how much time is left to finish the game.",
      "Russell also wrote programs for Othello and backgammon. At Berkeley he worked on a problem called metareasoning. One decision concerns what to do on the board. Another concerns what to think about before acting. A program could spend precious time establishing that a dreadful move is even worse than it first appeared. The discovery would leave its choice of moves unchanged.",
      "Russell wanted a way to judge the value of doing another calculation. He could imagine a program that would weigh the chance of learning something useful against the cost of the time spent finding it out. There was a catch. Making that estimate could itself consume the time available to play.",
      "The difficulty went straight to the definition of intelligence. A common ideal in decision theory is to choose the action with the best expected outcome, given what you know. To see how formidable a demand that places on a computer, consider what it would take to evaluate every possible continuation of an ordinary game of chess. The rules are public. Both players can see every piece. Even here the arithmetic gets away from you.",
      "Russell came to favor a comparison with a more precise set of competitors. Fix the machine, with its particular memory and speed. Specify the sorts of situations in which it will have to act. Of all the programs that could run on that machine, which would do best over those situations? He called the ideal bounded optimality.",
      "There was no general recipe for finding that program. In simple settings, though, researchers could begin to prove things about the best use of a limited computer. Russell could now teach a class in which the queue at Imperial College would have been part of the intellectual problem. A computer with seven seconds left to play might reasonably do something different from one with three."
    ],
    "sources": [
      {
        "title": "Stuart Russell, Defining Intelligence, Edge conversation, 2017",
        "url": "https://www.edge.org/conversation/stuart_russell-defining-intelligence"
      },
      {
        "title": "Stuart Russell on chess and metareasoning, Lex Fridman Podcast 9, opening minutes, transcript",
        "url": "https://lawwu.github.io/transcripts/KsZI5oXBC0k.html"
      },
      {
        "title": "Natalie Wolchover, Concerns of an Artificial Intelligence Pioneer, Quanta Magazine, April 21, 2015",
        "url": "https://www.quantamagazine.org/artificial-intelligence-aligned-with-human-values-qa-with-stuart-russell-20150421/"
      }
    ]
  },
  {
    "heading": "The book nobody had started",
    "paragraphs": [
      "At lunch in Berkeley, members of the AI faculty kept coming back to a grievance about the books they had to teach from. Their students had grievances too. In a 1994 account of their teaching, Russell and Peter Norvig reported that the assigned AI text had come last among computer science books in a Berkeley student survey.",
      "Norvig remembered a recurring sequence of events. Someone at lunch would suggest that the people around the table ought to write a new book. Everybody would agree. Lunch would end.",
      "There were good reasons to hesitate. Robert Wilensky, who had advised Norvig, was involved in early discussions. Russell enjoyed his company and eventually concluded that the two of them disagreed so profoundly about the contents of an AI course that they could scarcely write one together.",
      "The field itself was in trouble. In the late 1980s enthusiasm for commercial systems built around rules supplied by human experts had faded. Russell watched funding and student interest fall away. He worried about the survival of the field just as he was getting excited about some of its new ideas.",
      "At Stanford he had seen two graduate students working on medical problems, Eric Horvitz and David Heckerman, take an interest in Judea Pearl’s work on reasoning with probabilities. A symptom can have several causes. Two symptoms may be related because they have a cause in common. Pearl’s work gave researchers a way to draw those relationships and reason about the weight of the evidence. Meanwhile, machine learning was giving computers a larger part in acquiring knowledge from examples. Both developments occupied more and more of Russell’s lectures. His own course notes grew to about two hundred pages.",
      "Norvig had left for a job at Sun Microsystems by the time the book finally took shape. At a conference about a year after leaving, he ran into Russell and asked whether the Berkeley group was halfway through writing it by now. Russell told him they were still talking. This time the two of them agreed to do it.",
      "They divided up chapters. Norvig was in Boston and Russell in Berkeley. A long-distance writing session could involve a dial-up connection, a command to display the text of a file on one computer and a hopeful attempt to catch it on the other. Figures were another matter. Russell particularly valued Norvig’s ability to entertain an objection without taking it personally, a useful quality in someone about to spend years revising your prose.",
      "Their organizing idea was the agent, something that receives information about its surroundings and acts on it. Imagine a delivery robot. It has to recognize a doorway, keep track of where it is, plan a route and decide how to respond when someone steps out in front of it. In an older course those capabilities might have appeared in separate units on vision, reasoning, planning and control, with the student left to work out how they belonged together.",
      "Russell and Norvig kept returning to the decisions facing the same kind of actor. They wrote software to accompany the chapters so that students could see how the parts fit. A reader could disagree with their account of intelligence and still have a working example to take apart.",
      "The first edition of *Artificial Intelligence: A Modern Approach* bears the date 1995. By the fourth US edition in 2020, deep learning had a chapter of its own. The authors’ website reports adoption by more than 1,500 schools. The size of that audience came with a continuing obligation. Every time the field changed, the two men had to decide how much of their account of it to write all over again.",
      "In the acknowledgments to the fourth edition Russell thanked his wife, Loy Sheflott, for her patience. He expressed the hope that four younger readers in particular would eventually pick up the book, once they had forgiven him for spending so much time writing it."
    ],
    "sources": [
      {
        "title": "Stuart Russell, Defining Intelligence, Edge conversation, 2017",
        "url": "https://www.edge.org/conversation/stuart_russell-defining-intelligence"
      },
      {
        "title": "Peter Norvig on the origins of the textbook, Lex Fridman Podcast 42, transcript",
        "url": "https://lawwu.github.io/transcripts/transcript__VPxEcT_Adc.html"
      },
      {
        "title": "Stuart Russell and Peter Norvig, A Modern, Agent-Oriented Approach to Introductory Artificial Intelligence, AAAI symposium, 1994, PDF",
        "url": "https://cdn.aaai.org/Symposia/Fall/1994/FS-94-05/FS94-05-004.pdf#page=1"
      },
      {
        "title": "Russell and Norvig, Artificial Intelligence: A Modern Approach, fourth global edition, preface, acknowledgments and author biographies, PDF",
        "url": "https://people.eecs.berkeley.edu/~russell/aima/global-Preface.pdf#page=10"
      },
      {
        "title": "Russell and Norvig, Artificial Intelligence: A Modern Approach, book site and reported adoption",
        "url": "https://aima.cs.berkeley.edu/"
      },
      {
        "title": "Russell and Norvig, editions and translations of Artificial Intelligence: A Modern Approach",
        "url": "https://aima.cs.berkeley.edu/~russell/aima/translations.html"
      }
    ]
  },
  {
    "heading": "The house in Birmingham",
    "paragraphs": [
      "Russell traces one of the more unusual passages in the textbook to a real estate transaction. His parents had sold their house near the University of Birmingham to David Lodge, a professor of English literature who was already well known as a novelist.",
      "Russell never met Lodge. He did read *Changing Places* and *Small World*. He had recently moved to Berkeley and found himself reading about academics shuttling between lightly disguised versions of Birmingham and Berkeley. The coincidence held his attention long enough for a scene at a literary conference to stay with him.",
      "A young scholar asks a panel of theorists to imagine that everyone has accepted their arguments. What happens next? The academics, so well prepared to fight their respective corners, have surprisingly little to say about victory.",
      "Russell tried the question on his own profession. For decades the ambition had been to make machines as intelligent as people, perhaps more so. Suppose a lab actually managed it. What would happen to the people who had been doing the work, or to everyone else?",
      "The first edition ended with a section called “What If We Do Succeed?” Russell later described it as an airing of possibilities with little in the way of a conclusion. For years the question occupied a few pages at the back of a very large book."
    ],
    "sources": [
      {
        "title": "Stuart Russell, Human Compatible, chapter one, Penguin Random House, 2019",
        "url": "https://penguinrandomhousehighereducation.com/book/?isbn=9780525558637"
      },
      {
        "title": "Russell and Norvig, editions and translations of Artificial Intelligence: A Modern Approach",
        "url": "https://aima.cs.berkeley.edu/~russell/aima/translations.html"
      }
    ]
  },
  {
    "heading": "Reading a seismogram in Vienna",
    "paragraphs": [
      "In 2009 Russell began working on a project in which the cost of a wrong answer was already clear. At the International Data Centre in Vienna, analysts review signals from instruments around the world for evidence of events that could include an underground nuclear explosion. The work supports verification of the Comprehensive Nuclear-Test-Ban Treaty.",
      "Before anyone can consider the cause of an event, someone has to establish that an event took place. A single disturbance can leave traces at many stations, at different times. Two disturbances can overlap. An instrument can pick up a local noise that has no counterpart anywhere else. After a large earthquake, the aftershocks alone can give an analyst a formidable sorting job.",
      "Nimar Arora, a doctoral student advised by Russell at Berkeley, made this problem the subject of his dissertation. Working with Russell and Erik Sudderth, he developed a system called NET-VISA. The researchers started with a picture of how a disturbance in the world might produce the collection of observations that reached Vienna. Then they asked which combination of events could most plausibly account for what the stations had recorded.",
      "It was a version of the problem Russell had admired in medical reasoning. Several apparently independent pieces of evidence might point to the same underlying cause. A sensible answer also had to leave room for the possibility that a particular observation meant very little.",
      "Arora completed his dissertation in 2012. The researchers reported striking improvements in comparisons with the automatic system then in use. Analysts in Vienna still had to find out how much the system would add to the events they were already catching in their daily reviews.",
      "The distinction shows up in the monitoring organization’s account of what happened next. In 2018 analysts began routinely receiving NET-VISA’s results alongside the existing automatic bulletin. They could see which additional events entered the reviewed record through the new system. Earlier tests had suggested they might miss about ten percent fewer events. The Preparatory Commission reported that the results in operation that year bore out the estimate.",
      "That figure concerns missed events of all kinds. It says nothing about the number of nuclear tests discovered. Its significance lies in a change to a particular human task. When the analysts sat down to assemble a record of what had happened around the world, they had a second account to examine and a better chance of finding something the first had overlooked."
    ],
    "sources": [
      {
        "title": "Nimar S. Arora, Model-based Bayesian Seismic Monitoring, UC Berkeley dissertation, 2012",
        "url": "https://www2.eecs.berkeley.edu/Pubs/TechRpts/2012/EECS-2012-125.html"
      },
      {
        "title": "Nimar S. Arora, Stuart Russell and Erik Sudderth, NET-VISA, Bulletin of the Seismological Society of America, PDF",
        "url": "https://people.eecs.berkeley.edu/~russell/papers/bssa-netvisa.pdf"
      },
      {
        "title": "Stuart Russell, Global seismic monitoring for the Comprehensive Nuclear-Test-Ban Treaty",
        "url": "https://people.eecs.berkeley.edu/~russell/research-ctbt.html"
      },
      {
        "title": "CTBTO Preparatory Commission, Annual Report 2018, NET-VISA results, PDF page 28",
        "url": "https://www.ctbto.org/sites/default/files/2022-08/00-ctbto_ar_2018_en.pdf#page=28"
      }
    ]
  },
  {
    "heading": "An audience in a picture gallery",
    "paragraphs": [
      "In November 2013 Russell took the question from the back of the book to the Dulwich Picture Gallery in south London. The audience consisted largely of retired people with an interest in ideas. He had to make his case without the mathematics he could count on at a computer science conference.",
      "He asked his listeners to consider several events that might change the course of human history. Among the contenders were a cure for aging, a visit from a civilization more advanced than ours and the invention of machines cleverer than their inventors. He favored the last possibility as the most consequential. A machine good enough at making discoveries might bring about some of the other advances on his list.",
      "To explain his unease he asked people to imagine learning that a superior civilization would arrive on Earth in a few decades. The years before it got here would presumably be busy ones. Russell could see very little comparable preparation for the possibility that people would create a superior intelligence themselves.",
      "A few months later he was in Iceland when National Public Radio called to ask about *Transcendence*, a film newly released in the United States. He was living in Paris, where it had yet to open. A meeting in Boston gave him a chance to catch up. He took a taxi from Logan Airport to a cinema and settled into the second row.",
      "On the screen Johnny Depp was playing an AI professor at Berkeley. In short order someone shot the professor. Russell remembered sinking a little lower in his seat.",
      "He joined the physicists Max Tegmark, Frank Wilczek and Stephen Hawking in writing about the film and its premise. In January 2015 he drafted an open letter encouraging the field to devote more effort to making increasingly capable systems beneficial. He was the first to sign it.",
      "In August 2016 Berkeley announced the launch of the Center for Human-Compatible Artificial Intelligence, with Russell at its head. Among the other investigators were the roboticists Anca Dragan and Pieter Abbeel and the cognitive scientist Tom Griffiths. The people who design machines that move among us and the people who study how we make up our minds would have plenty to ask each other."
    ],
    "sources": [
      {
        "title": "Stuart Russell, Human Compatible, chapter one, Penguin Random House, 2019",
        "url": "https://penguinrandomhousehighereducation.com/book/?isbn=9780525558637"
      },
      {
        "title": "Natalie Wolchover, Concerns of an Artificial Intelligence Pioneer, Quanta Magazine, April 21, 2015",
        "url": "https://www.quantamagazine.org/artificial-intelligence-aligned-with-human-values-qa-with-stuart-russell-20150421/"
      },
      {
        "title": "Jeffery Norris, UC Berkeley announces the Center for Human-Compatible Artificial Intelligence, August 29, 2016",
        "url": "https://vcresearch.berkeley.edu/news/uc-berkeley-launches-center-human-compatible-artificial-intelligence"
      }
    ]
  },
  {
    "heading": "What the person at the switch knows",
    "paragraphs": [
      "One route into the problem went back to a paper Russell and Andrew Ng had published in 2000 on inverse reinforcement learning. In a familiar learning problem, a designer specifies what earns a reward and the computer tries to discover how to earn it. Ng and Russell investigated how much one might learn about the reward by observing the behavior of someone already doing the job.",
      "Imagine watching a driver take a long route home. Perhaps the driver enjoys the view. Perhaps there is a difficult turn on the shorter route, or a school where the road gets congested at three. Reproducing the trip is easy enough. Knowing which route to take tomorrow, when the driver has an appointment and the school is closed, calls for a better understanding of the choice.",
      "In 2016 Dylan Hadfield-Menell, Dragan, Abbeel and Russell described a game with an important change in the relationship between the participants. A person and a machine share an interest in getting a good result for the person. Only the person knows at the outset how to value the different possible results. Both can act, and each can learn something from the other’s actions.",
      "Now imagine that the driver knows a learner is watching. She might take the shorter road on a Sunday to demonstrate when she considers it a good choice. The best way to teach can look quite different from the best way to get home on any particular day. The learner has a reason to seek information, and the teacher has a reason to provide it.",
      "The same four researchers then examined a situation in which the person has a chance to stop the machine. Their paper, *The Off-Switch Game*, brought a surprisingly ordinary kind of reasoning to a subject long associated with stories about rebellious robots.",
      "Suppose a machine is about to do something it calculates will produce a gain. If a person stops it, that gain will be lost. Under the rules of the game, a machine certain of its calculation can have a reason to keep the person away from the switch. The designers need never have given it a desire to survive.",
      "Now suppose the machine is uncertain about the value of the outcome. The person reaching for the switch may know something important. Perhaps proceeding will make matters worse. In those circumstances, letting the person intervene can improve the machine’s chances of doing what the person wants.",
      "A great deal hangs on what the machine believes about the reliability of that person. In a separate analysis, Tobias Wängberg and colleagues challenged the particular assumptions the original researchers used to represent human mistakes and the machine’s beliefs. They worked out how to analyze a wider range of cases, including a person reasoning sensibly from a different assessment of the payoffs.",
      "There is another difficulty as soon as a second human walks into the room. The owner of a delivery service may value speed. A pedestrian may value a wide berth on a narrow pavement. An exquisitely accurate reading of the owner’s wishes still leaves the pedestrian with a legitimate claim on the design of the machine."
    ],
    "sources": [
      {
        "title": "Andrew Y. Ng and Stuart Russell, Algorithms for Inverse Reinforcement Learning, ICML, 2000, PDF",
        "url": "https://people.eecs.berkeley.edu/~russell/papers/ml00-irl.pdf#page=1"
      },
      {
        "title": "Dylan Hadfield-Menell, Anca Dragan, Pieter Abbeel and Stuart Russell, Cooperative Inverse Reinforcement Learning, first posted June 2016",
        "url": "https://arxiv.org/abs/1606.03137"
      },
      {
        "title": "Hadfield-Menell, Dragan, Abbeel and Russell, The Off-Switch Game, first posted November 2016",
        "url": "https://arxiv.org/abs/1611.08219"
      },
      {
        "title": "Tobias Wängberg and colleagues, A Game-Theoretic Analysis of the Off-Switch Game, 2017",
        "url": "https://arxiv.org/abs/1708.03871"
      }
    ]
  },
  {
    "heading": "A disagreement about power",
    "paragraphs": [
      "Russell set out his case for changing the aims of AI in his 2019 book *Human Compatible*. One of the clearest challenges came in a public conversation the following year with the psychologist Steven Pinker.",
      "Pinker granted a substantial part of Russell’s premise. A machine given a small set of overriding goals and enormous freedom in how to pursue them could indeed cause trouble. He questioned the ease with which some accounts of the danger granted a future machine such extraordinary powers in the first place.",
      "Consider what the machine in a story of a successful takeover has to get right. It has to anticipate the reactions of people who are trying to stop it. It has to discover facts about the physical world, sometimes by doing experiments that take time. It has to manage the consequences of its own mistakes. Pinker pointed out that the sheer unpredictability of the world, so often cited as a reason we might lose control, would make life difficult for the machine too.",
      "The difference matters for anyone deciding what research deserves public money. A mathematical example can establish that an incentive exists under a particular set of rules. It takes a different kind of evidence to show how often an actual system will act on it, how much power it will have and whether an ordinary precaution will stop it.",
      "Russell took his argument into the US Senate in July 2023. In testimony on regulating AI he advocated basic safety requirements and taking systems off the market when they violated those requirements. By then the author of a textbook about how an agent should decide what to do was asking legislators to decide what a developer should have to show before giving it the chance."
    ],
    "sources": [
      {
        "title": "Stuart Russell, Human Compatible, chapter one, Penguin Random House, 2019",
        "url": "https://penguinrandomhousehighereducation.com/book/?isbn=9780525558637"
      },
      {
        "title": "Steven Pinker and Stuart Russell in conversation, Future of Life Institute, June 15, 2020",
        "url": "https://futureoflife.org/podcast/steven-pinker-and-stuart-russell-on-the-foundations-benefits-and-possible-existential-risk-of-ai/"
      },
      {
        "title": "Stuart Russell, written testimony for the US Senate hearing on AI regulation, July 25, 2023",
        "url": "https://chai.berkeley.edu/blog/2023/09/11/stuart-russell-testifies-on-ai-regulation-at-u-s-senate-hearing/"
      }
    ]
  },
  {
    "heading": "Learning when to ask for help",
    "paragraphs": [
      "As of December 28, 2026, UC Berkeley lists Stuart Russell as professor emeritus and professor in the Graduate School. He directs its Center for Human-Compatible Artificial Intelligence and is a faculty co-director of the Kavli Center for Ethics, Science, and the Public.",
      "A paper he published in June 2026 with Benjamin Plaut, Juan Liévano-Karim and Hanlin Zhu in the Journal of Machine Learning Research tackles a difficulty anyone who has supervised a beginner will recognize. There are jobs where a mistake is a useful lesson and jobs where the first serious mistake can put an end to the lesson altogether.",
      "A learner in a computer game can lose a life, restart and try the other door. A machine entrusted with the only copy of a family photograph may have just one chance to decide whether to throw it away. The obvious remedy is to have someone experienced check the decision. If the machine refers every photograph to the owner forever, the family has acquired a particularly laborious way of sorting a box of pictures.",
      "The researchers studied a learner that can turn to a mentor and carry what it learns from one situation into similar situations. They compared the learner with the mentor, giving each the same starting point. Under the assumptions of their model, the gap in expected performance per decision could shrink toward zero even as the fraction of decisions referred to the mentor also fell toward zero. The mentor could be fallible. A pupil who caught up could still make mistakes.",
      "The assumptions include enough regularity for experience in one situation to tell the learner something useful about another. In the family photographs, two prints might look nearly identical to a machine. Only one has a note in a grandmother’s hand on the back. The mathematics leaves the designer with the hard job of establishing which resemblances matter in a particular setting.",
      "Russell has also been making a more speculative argument in public. At the 2026 Hindustan Times Leadership Summit in New Delhi, covered in December, he suggested that systems trained to imitate human behavior could pick up tendencies toward self-preservation. He urged mandatory safety testing before release. He also suggested more modest jobs for today’s systems, such as reminding a customer service worker about information that needs to be disclosed.",
      "The imitation argument is distinct from the one in the switch game. One asks what a machine might absorb from examples of human conduct. The other shows how a particular incentive can arise even in a machine that has never seen a human struggle to survive. Neither establishes that a future system will be able to seize control of the infrastructure Russell worries about."
    ],
    "sources": [
      {
        "title": "UC Berkeley, Department of Electrical Engineering and Computer Sciences, Stuart J. Russell, current faculty listing",
        "url": "https://www2.eecs.berkeley.edu/Faculty/Homepages/russell.html"
      },
      {
        "title": "Berkeley Inspire, Stuart Russell and the Center for Human-Compatible Artificial Intelligence",
        "url": "https://inspire.berkeley.edu/o/stuart-russell-center-human-compatible-artificial-intelligence/"
      },
      {
        "title": "Kavli Center for Ethics, Science, and the Public, Stuart Russell, leadership profile",
        "url": "https://kavlicenter.berkeley.edu/people/stuart-russell"
      },
      {
        "title": "Benjamin Plaut, Juan Liévano-Karim, Hanlin Zhu and Stuart Russell, Safe Learning Under Irreversible Dynamics via Asking for Help, Journal of Machine Learning Research, 2026",
        "url": "https://www.jmlr.org/papers/v27/25-2248.html"
      },
      {
        "title": "Plaut and colleagues, full paper, June 2026, mentor comparison and performance criteria on page 2, PDF",
        "url": "https://www.jmlr.org/papers/volume27/25-2248/25-2248.pdf"
      },
      {
        "title": "Hindustan Times, Stuart Russell on pre-release testing and self-preservation, leadership summit coverage updated December 14, 2026",
        "url": "https://www.hindustantimes.com/india-news/at-htls-stuart-russell-says-ai-that-learns-from-humans-is-picking-up-our-survival-instinct-101794641912873.html/"
      },
      {
        "title": "Hindustan Times, Stuart Russell in New Delhi on AI and imitation, coverage updated December 10, 2026",
        "url": "https://www.hindustantimes.com/india-news/hindustan-times-leadership-summit-stuart-russell-ai-use-101794637483391.html/"
      }
    ]
  },
  {
    "heading": "Why RACH recognizes Stuart Russell",
    "paragraphs": [
      "RACH recognizes Stuart Russell for giving generations of students a way to think about decisions under uncertainty and for following that question into places where a mistake carries real consequences. With Peter Norvig he made the choices facing an intelligent agent the organizing idea of a widely taught course. With Nimar Arora and Erik Sudderth he helped give analysts in Vienna a better chance of noticing events in a worldwide stream of observations.",
      "His work with students and colleagues on human intervention has given other researchers a precise argument to examine, challenge and improve. A person who interrupts a machine may be supplying the most valuable information the machine has received all day.",
      "At Imperial College the schoolboy with the box of cards wanted his program to make good use of the few seconds it had to itself. Half a century later he is still studying how a machine should spend its next turn. One of the moves he wants it to consider is asking the person beside it for help."
    ],
    "sources": [
      {
        "title": "Stuart Russell and Peter Norvig, A Modern, Agent-Oriented Approach to Introductory Artificial Intelligence, AAAI symposium, 1994, PDF",
        "url": "https://cdn.aaai.org/Symposia/Fall/1994/FS-94-05/FS94-05-004.pdf#page=1"
      },
      {
        "title": "Russell and Norvig, Artificial Intelligence: A Modern Approach, book site and reported adoption",
        "url": "https://aima.cs.berkeley.edu/"
      },
      {
        "title": "Russell and Norvig, Artificial Intelligence: A Modern Approach, fourth global edition, preface, acknowledgments and author biographies, PDF",
        "url": "https://people.eecs.berkeley.edu/~russell/aima/global-Preface.pdf#page=10"
      },
      {
        "title": "Nimar S. Arora, Model-based Bayesian Seismic Monitoring, UC Berkeley dissertation, 2012",
        "url": "https://www2.eecs.berkeley.edu/Pubs/TechRpts/2012/EECS-2012-125.html"
      },
      {
        "title": "Nimar S. Arora, Stuart Russell and Erik Sudderth, NET-VISA, Bulletin of the Seismological Society of America, PDF",
        "url": "https://people.eecs.berkeley.edu/~russell/papers/bssa-netvisa.pdf"
      },
      {
        "title": "CTBTO Preparatory Commission, Annual Report 2018, NET-VISA results, PDF page 28",
        "url": "https://www.ctbto.org/sites/default/files/2022-08/00-ctbto_ar_2018_en.pdf#page=28"
      },
      {
        "title": "Hadfield-Menell, Dragan, Abbeel and Russell, The Off-Switch Game, first posted November 2016",
        "url": "https://arxiv.org/abs/1611.08219"
      },
      {
        "title": "Benjamin Plaut, Juan Liévano-Karim, Hanlin Zhu and Stuart Russell, Safe Learning Under Irreversible Dynamics via Asking for Help, Journal of Machine Learning Research, 2026",
        "url": "https://www.jmlr.org/papers/v27/25-2248.html"
      }
    ]
  }
];
