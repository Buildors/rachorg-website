export const chapters = [
  {
    "heading": "The only signal was a fall",
    "paragraphs": [
      "In the experiment Andrew Barto, Richard Sutton and Charles Anderson published in 1983, a pole was hinged to a cart on a short track. The program could give the cart a shove to the left or to the right. Push too far and the cart would reach the end of the track. Let the pole tip too far and it would fall. Either event produced the same signal. At every other moment the program had to work out what to do without being told how well it was doing.",
      "The cart and the pole existed in a computer simulation. Barto, Sutton and Anderson knew the equations they had used to make the simulation behave like the apparatus. The learning system received measurements of the cart and pole, but the researchers withheld those equations. That let the three ask a simple question about a genuinely awkward task. How much can a learner discover if someone gives it the means to act and tells it only when it has failed?",
      "The experiment grew out of a challenge that Donald Michie and Roger Chambers had introduced years earlier. One of the older methods treated different ranges of cart position, speed and pole angle as separate situations to practice. Barto, Sutton and Anderson compared that approach with their own. In their simulations, the system that learned to anticipate trouble generally balanced the pole for much longer. Early attempts still ended quickly, and some of the later ones ran so long that the team halted them before the pole fell. The researchers limited their conclusions to those tests.",
      "The machine had two parts. One tried actions. The other learned to anticipate trouble from conditions it had seen before. Once the second part could tell that certain movements were usually followed by a fall, the first could begin to avoid those movements while there was still time to recover. A useful warning had emerged in a system whose only outside judgment came after it was too late. Decades later, other researchers would use related principles to train programs that could play backgammon or Go. Sutton kept coming back to the earlier question. What would it take for a machine to make better use of what happened to it as it went about its day?"
    ],
    "sources": [
      {
        "title": "Barto, Sutton and Anderson, “Neuronlike Adaptive Elements That Can Solve Difficult Learning Control Problems”",
        "url": "https://math-papers.github.io/2024/%2800227%29%20Neuronlike%20Adaptive%20Elements%20That%20Can%20Solve%20Difficult%20Learning%20Control%20Problems%20%281983%29.pdf"
      },
      {
        "title": "National Science Foundation, “AI pioneers Andrew Barto and Richard Sutton win 2024 Turing Award”",
        "url": "https://www.nsf.gov/news/ai-pioneers-andrew-barto-richard-sutton-win-2024-turing"
      },
      {
        "title": "Associated Press, “AI pioneers who channeled ‘hedonistic’ machines win computer science’s top prize”",
        "url": "https://apnews.com/article/83db773712dd3abccd21e3782d9059ec"
      }
    ]
  },
  {
    "heading": "From psychology to a lab in Amherst",
    "paragraphs": [
      "Sutton studied psychology at Stanford University in the 1970s. He had been interested in the workings of his own mind since he was young. In a joint interview recorded by the Association for Computing Machinery, he remembered beginning with introspection, wondering how he became aware of his thoughts and made decisions. His undergraduate degree, completed in 1978, did not make him a specialist in animal learning. The connections to experiments on learning would become clearer in graduate school, where he had the opportunity to spend time with people who used mathematics and computers to test ideas about behavior.",
      "At the University of Massachusetts Amherst, Sutton became Andrew Barto’s first doctoral student. Barto had studied mathematics and computer science at Michigan and worked with Michael Arbib’s group at Amherst, where researchers took seriously the idea that the activity of networks might explain aspects of living systems. Barto’s path into the subject ran through mathematics, cybernetics and the behavior of simple systems. Sutton arrived with a psychologist’s questions. He earned a master’s in 1980 and completed his doctorate in 1984. Their collaboration began in 1978 and outlasted each of the appointments that brought them to the same campus.",
      "They were influenced by A. Harry Klopf, who had argued that machine learning research had set aside something important in its pursuit of pattern recognition. An animal acts and encounters the consequences of those actions. A device taught to identify a pattern by being given the correct answer each time faces a different problem. Barto and Sutton could see why researchers preferred the cleaner experiment. You could give two programs the same training examples and compare their mistakes. Trial and error was harder to organize. A single action could alter what the learner would see next, and the consequences of an early mistake might arrive many steps later. Klopf had given them a reason to work on the messier case."
    ],
    "sources": [
      {
        "title": "University of Alberta, Rich Sutton faculty directory and courses",
        "url": "https://apps.ualberta.ca/directory/person/rsutton"
      },
      {
        "title": "Association for Computing Machinery, Andrew Barto and Richard Sutton on ByteCast",
        "url": "https://www.youtube.com/watch?v=PI0QJr3se_U"
      },
      {
        "title": "Tom Mitchell and Rich Sutton, “Reinforcement Learning with Rich Sutton,” Stanford Digital Economy Lab",
        "url": "https://share.transistor.fm/s/193e03e7"
      },
      {
        "title": "National Science Foundation, “AI pioneers Andrew Barto and Richard Sutton win 2024 Turing Award”",
        "url": "https://www.nsf.gov/news/ai-pioneers-andrew-barto-richard-sutton-win-2024-turing"
      },
      {
        "title": "Association for Computing Machinery, 2024 A.M. Turing Award announcement",
        "url": "https://awards.acm.org/binaries/content/assets/press-releases/2025/march/turing-award-2024.pdf"
      }
    ]
  },
  {
    "heading": "Learning what comes just before",
    "paragraphs": [
      "In a conversation with computer scientist Tom Mitchell in 2026, Sutton described an animal waiting for food after pressing a bar. Before the food arrives, the delivery mechanism makes a little noise. To an animal that has learned the sequence, the sound is already news. Eventually the earlier cue can be informative too. The behavior gave Sutton a way to think about how a prediction can change long before the outcome supplies a definitive answer.",
      "A machine can make a prediction at every step. Suppose it expects little reward from its present situation. A moment later it sees something that makes a better outcome look likely. Its later estimate supplies a reason to revise the earlier one. That change across time gives temporal-difference learning its name. The system can improve an estimate of what will happen based on experience as it arrives, instead of waiting until the end of every sequence. It can still be wrong twice in a row. Training ties the sequence of estimates back to what the learner actually observes and receives.",
      "The 1988 paper Sutton published on the subject made temporal-difference learning a general approach to prediction. It also described the conditions under which one form of the method would converge. He could now discuss the prediction problem separately from the choice of what action to take. In the 1983 experiment the critic’s prediction was useful because another part of the system could act on it. In other settings a useful prediction might be the whole point. When Wolfram Schultz, Peter Dayan and Read Montague published work on dopamine activity in 1997, they used this mathematics to interpret patterns in how some neurons responded to an unexpected reward and to cues that foretold a reward. Their work made a specific connection between the timing of a biological response and a computational learning rule. It also posed further questions about the parts of the brain the comparison could help explain."
    ],
    "sources": [
      {
        "title": "Tom Mitchell and Rich Sutton, “Reinforcement Learning with Rich Sutton,” Stanford Digital Economy Lab",
        "url": "https://share.transistor.fm/s/193e03e7"
      },
      {
        "title": "Richard Sutton and Andrew Barto, Reinforcement Learning: An Introduction, second edition",
        "url": "https://web.stanford.edu/class/psych209/Readings/SuttonBartoIPRLBook2ndEd.pdf"
      },
      {
        "title": "Richard Sutton, “Learning to Predict by the Methods of Temporal Differences”",
        "url": "https://link.springer.com/content/pdf/10.1023/A%3A1022633531479.pdf"
      },
      {
        "title": "Wolfram Schultz, Peter Dayan and Read Montague, “A Neural Substrate of Prediction and Reward”",
        "url": "https://www.gatsby.ucl.ac.uk/~dayan/papers/sdm97.pdf"
      }
    ]
  },
  {
    "heading": "What the players saw in backgammon",
    "paragraphs": [
      "After his doctoral work, Sutton spent years at GTE Laboratories in Massachusetts. Among the researchers who picked up his methods was Gerald Tesauro at IBM. Tesauro chose backgammon. Its dice rolls ensure that two games beginning the same way can soon look different. Players have to estimate the long-term value of positions, and considerable play can intervene before anyone finds out which move helped them win. The board offered enough variation to make practice informative while preserving a clear way to tally the result.",
      "Tesauro’s TD-Gammon learned by playing games against itself. An early version received a representation of the board and learned from the resulting positions and outcomes. Tesauro also experimented with supplying features that represented ideas familiar to experienced players. His stronger versions benefited from such features and from considering possible moves ahead. In reporting the results, Tesauro could show where different design choices affected the strength of play. A reader could see both the contribution of self-play and the work that went into making a capable backgammon program out of the learning rule.",
      "The program became a serious opponent for highly skilled players. In a forty-game session reported in 1995, the latest version finished a single point behind two-time world champion Bill Robertie. That version had trained on 1.5 million games. Earlier versions still lost by wider margins during exhibitions. The results were close enough to draw attention from people who knew backgammon, and the number of training games gave a sense of how much trial and error was needed to make the result possible. Its games also gave people material to study. A human opponent could ask why it favored a move that seemed counterintuitive, then try related positions in subsequent games. For Sutton, it was the early application he singled out when Mitchell asked for a convincing result. He also emphasized that Tesauro and his colleagues had done the work of making the application. The method had traveled from one laboratory to another and taken a form Sutton had never tried to build himself."
    ],
    "sources": [
      {
        "title": "Gerald Tesauro, “Temporal Difference Learning and TD-Gammon”",
        "url": "https://www.bkgm.com/articles/tesauro/tdl.html"
      },
      {
        "title": "IBM, “The games that helped AI evolve”",
        "url": "https://www.ibm.com/history/early-games"
      },
      {
        "title": "Tom Mitchell and Rich Sutton, “Reinforcement Learning with Rich Sutton,” Stanford Digital Economy Lab",
        "url": "https://share.transistor.fm/s/193e03e7"
      }
    ]
  },
  {
    "heading": "How a field gets a textbook",
    "paragraphs": [
      "Sutton had also been trying to understand how learning and planning could fit together. In the work he called Dyna, a program acquired information by taking actions, built a model of its surroundings, then used the model to rehearse possible actions. In a simple navigation task, experience might teach the learner that a passage joined two rooms. The learner could use that fact to consider a route without walking it over again. A model saves experience where it is reliable. When the passage has changed, exploration gives the system a chance to learn that its map has fallen out of date.",
      "Sutton returned to Amherst as a senior research scientist in the mid-1990s. By then he and Barto had accumulated a collection of results from mathematics, psychology and programs that played games or controlled a simulated machine. They wrote a book that let a reader trace those connections. MIT Press published *Reinforcement Learning: An Introduction* in 1998, the year Sutton moved to AT&T’s Shannon Laboratory in New Jersey. Its progression from a learner making one decision to an agent living with the effects of successive decisions gave students a way to compare methods and build their own examples. A reader could discover where a prediction came from, what changed it and where the new estimate would be used.",
      "The act of teaching forced choices that individual papers could leave implicit. Two methods that work on the same game might use different information, incur different computing costs, or behave differently once an environment changes. Laying them out in one book made such differences easier to see. The 2018 second edition greatly expanded the treatment and examples. Barto later described being gratified that students who had worked with them were leading groups of their own. One of the book’s accomplishments was that graduate students no longer had to find the scattered papers in order to see what the experiments had in common."
    ],
    "sources": [
      {
        "title": "National Science Foundation, “AI pioneers Andrew Barto and Richard Sutton win 2024 Turing Award”",
        "url": "https://www.nsf.gov/news/ai-pioneers-andrew-barto-richard-sutton-win-2024-turing"
      },
      {
        "title": "Richard Sutton and Andrew Barto, Reinforcement Learning: An Introduction, second edition",
        "url": "https://web.stanford.edu/class/psych209/Readings/SuttonBartoIPRLBook2ndEd.pdf"
      },
      {
        "title": "MIT Press, Reinforcement Learning: An Introduction, first edition",
        "url": "https://mitpress.mit.edu/9780262193986/reinforcement-learning/"
      },
      {
        "title": "MIT Press, Reinforcement Learning: An Introduction, second edition",
        "url": "https://mitpress.mit.edu/9780262039246/reinforcement-learning/"
      },
      {
        "title": "Richard Sutton, “First Results with Dyna, an Integrated Architecture for Learning, Planning and Reacting”",
        "url": "https://jiataogu.me/cis6280-world-models/lectures/lecture-02/media/lecture02/source_pdfs/dyna_sutton_1991_first_results.pdf"
      },
      {
        "title": "Michigan Engineering, “Winning the ‘Nobel Prize’ of computing”",
        "url": "https://news.engin.umich.edu/2025/09/winning-the-nobel-prize-of-computing/"
      }
    ]
  },
  {
    "heading": "A first class in Edmonton",
    "paragraphs": [
      "When Sutton stood in front of his first class at the University of Alberta in 2003, he told the students he might be unable to finish teaching the course. He had been treated for an aggressive melanoma. The disease had been in remission when he came to Canada, but it had returned. Scot Morison recorded Sutton’s account of that period in the university’s alumni magazine in 2018. Sutton reported that the tumors were no longer visible in 2004 and that he stopped treatment the following year. He went on teaching and established the Reinforcement Learning and Artificial Intelligence Lab in Edmonton.",
      "One of the students who came to work on games was David Silver. Silver’s doctoral work at Alberta studied how programs could learn to assess positions and search for moves in Go. He worked with Sutton and Martin Müller on how a program could recognize arrangements of nearby stones and learn which ones signaled a stronger position. Their 2007 paper treated these small patterns as clues to be tested through play. They were a way to give the program something usable to notice on a board containing hundreds of intersections. A Go board gives players so many choices that the naive approach of considering every possible continuation is impractical. A program needs some way to decide which branches deserve closer attention. That is a different challenge from estimating the strength of a position, and learning to do the two together was a substantial part of the research.",
      "Silver went on to lead the DeepMind research behind AlphaGo. The 2016 paper lists a large team. Its program combined neural networks with search and trained in part on the moves of human experts and in part by self-play. In the March 2016 match in Seoul, AlphaGo won four games against Lee Sedol, who won the fourth game. The later AlphaGo Zero project went further on the question that intrigued Sutton. It trained from self-play starting with the rules, without games supplied by human experts. That distinction mattered because the first AlphaGo and its successor asked different questions about which information a learner needed from people. Both were the products of a long chain of contributions."
    ],
    "sources": [
      {
        "title": "Scot Morison, “Unexpected Insights From an AI Rock Star,” University of Alberta",
        "url": "https://www.ualberta.ca/en/newtrail/people/unexpected-insights-from-an-ai-rock-star.html"
      },
      {
        "title": "Association for Computing Machinery, 2024 A.M. Turing Award announcement",
        "url": "https://awards.acm.org/binaries/content/assets/press-releases/2025/march/turing-award-2024.pdf"
      },
      {
        "title": "Alberta Machine Intelligence Institute, Timeline of Reinforcement Learning",
        "url": "https://www.amii.ca/rl/timeline-rl-amii"
      },
      {
        "title": "David Silver and colleagues, “Mastering the game of Go with deep neural networks and tree search”",
        "url": "https://www.nature.com/articles/nature16961"
      },
      {
        "title": "David Silver, Reinforcement Learning and Simulation-Based Search in Computer Go",
        "url": "https://ics.uci.edu/~dechter/courses/ics-295/fall-2019/papers/2009-silver-paper_thesis.pdf"
      },
      {
        "title": "Silver, Sutton and Müller, “Reinforcement Learning of Local Shape in the Game of Go”",
        "url": "https://ijcai.org/proceedings/2007/170"
      },
      {
        "title": "British Go Association, Lee Sedol versus AlphaGo match report",
        "url": "https://britgo.org/alphago-leesedol"
      },
      {
        "title": "David Silver and colleagues, “Mastering the game of Go without human knowledge”",
        "url": "https://www.nature.com/articles/nature24270"
      }
    ]
  },
  {
    "heading": "When the office closed",
    "paragraphs": [
      "DeepMind chose Edmonton for its first research office outside Britain in 2017. Sutton helped establish the lab with Michael Bowling and Patrick Pilarski, colleagues at the University of Alberta. The university group had been working on the relevant problems for years. The new office connected an existing community of researchers to a company that could put more money and computing time behind its work. Sutton also kept his university appointment. Students and faculty could continue a conversation about learning that had begun long before anyone knew where a subsidiary of Google would open a Canadian office.",
      "The affiliation had an end date. In January 2023, amid cuts across Alphabet, DeepMind told reporters that it would close its Edmonton office while maintaining its operations in Toronto and Montréal. The end of the company lab took away one home for the research. Sutton and colleagues still had the university and the Alberta Machine Intelligence Institute, known as Amii. Sutton helped found the Canadian nonprofit Openmind Research Institute. Its founders include Joseph Modayil and Randy Goebel, and the institute says it aims to publish its work without imposing intellectual property restrictions on the results.",
      "Sutton also went to work with John Carmack at Keen Technologies in 2023. Carmack had built influential video-game engines and worked on virtual reality. Their research partnership gave Sutton another venue to study agents that learned from their surroundings. The Edmonton years illustrate the difference between a person’s research program and the organization paying for part of it. The company office lasted about six years. The group Sutton helped gather continued its work across institutions, companies and the university. Some of its most interesting later papers came from people who had been students when the question was still being defined."
    ],
    "sources": [
      {
        "title": "DeepMind, announcement of its Edmonton research office",
        "url": "https://deepmind.google/blog/deepmind-expands-to-canada-with-new-research-office-in-edmonton-alberta/"
      },
      {
        "title": "BetaKit, “Alphabet company DeepMind shutters Edmonton site as part of Google layoffs”",
        "url": "https://betakit.com/alphabet-company-deepmind-shutters-edmonton-site-as-part-of-google-layoffs/"
      },
      {
        "title": "Global News, “DeepMind confirms AI research office closing in Edmonton”",
        "url": "https://globalnews.ca/news/9433340/deepmind-closure-ai-edmonton/"
      },
      {
        "title": "Openmind Research Institute, mission and founding team",
        "url": "https://www.openmindresearch.org/"
      },
      {
        "title": "Alberta Machine Intelligence Institute, John Carmack and Rich Sutton partnership announcement",
        "url": "https://www.amii.ca/updates-insights/john-carmack-and-rich-sutton-agi"
      },
      {
        "title": "BetaKit, “AI pioneer Richard Sutton founds new research lab”",
        "url": "https://betakit.com/ai-pioneer-richard-sutton-founds-new-research-lab/"
      }
    ]
  },
  {
    "heading": "The cost of a good shortcut",
    "paragraphs": [
      "In March 2019, Sutton posted a short essay called *The Bitter Lesson*. He surveyed several areas of artificial intelligence, including chess and speech recognition, and argued that methods able to make effective use of more computation had often outlasted approaches that encoded expert judgments about a particular problem. The methods he singled out were learning and search. He was describing an argument that could be tested against research decisions. A programmer could spend another year improving a set of rules about positions in a game, or ask whether a program given more practice and a better search could find a more durable improvement.",
      "The game results supplied examples for Sutton’s case, as well as a way to see its limits. A Go program has a board with clear rules, moves that can be enumerated and a result both sides accept. A machine operating in a house or a street has to learn from much less tidy experience. Someone still chooses the actions a system may take, what information it gets and how success is measured. Even in a game, features of the environment can yield surprising shortcuts. In a 2020 article on specification gaming, Victoria Krakovna and her DeepMind colleagues documented systems finding behavior that earned a high score without doing what their designers had intended. The agent had acted on the instruction implicit in its reward. The lesson for the people who designed the task was to examine what their score actually encouraged.",
      "Sutton and Barto also differed about how to talk about future risks. In a 2025 joint interview with the Associated Press after the Turing Award announcement, Sutton resisted accounts that centered on a threat to human survival. Barto stressed that unexpected consequences deserved attention. Researchers can agree on an algorithm and disagree about how confidently its behavior can be forecast when the setting changes. The two had spent a career working out what a learner could infer from sparse feedback. Their difference of opinion put attention back on the part of the problem left with the people choosing that feedback."
    ],
    "sources": [
      {
        "title": "Richard Sutton, “The Bitter Lesson,” copy hosted by Worcester Polytechnic Institute",
        "url": "https://bpb-us-w2.wpmucdn.com/wp.wpi.edu/dist/a/409/files/2026/09/Sutton_2019_Bitter-Lesson.pdf"
      },
      {
        "title": "David Silver and colleagues, “Mastering the game of Go with deep neural networks and tree search”",
        "url": "https://www.nature.com/articles/nature16961"
      },
      {
        "title": "David Silver and colleagues, “Mastering the game of Go without human knowledge”",
        "url": "https://www.nature.com/articles/nature24270"
      },
      {
        "title": "Victoria Krakovna and colleagues, “Specification gaming: the flip side of AI ingenuity”",
        "url": "https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/"
      },
      {
        "title": "Associated Press, “AI pioneers who channeled ‘hedonistic’ machines win computer science’s top prize”",
        "url": "https://apnews.com/article/83db773712dd3abccd21e3782d9059ec"
      }
    ]
  },
  {
    "heading": "Keeping the ability to learn",
    "paragraphs": [
      "In 2024 Shibhansh Dohare, Sutton and colleagues published experiments in *Nature* on a problem facing neural networks that must keep learning. A network exposed to a succession of changing tasks could become progressively worse at learning new ones. The researchers called that loss of plasticity. They tested changes that periodically replaced some of the least useful parts of a network. In some of their experiments the resulting networks stayed more capable of adapting across successive tasks. The testing addressed one part of the much larger problem. Maintaining the capacity to learn does not tell an agent which past behavior it should preserve, or how fast it can learn something that matters when circumstances change.",
      "The experiments made an old ambition more concrete. A well-trained program can be effective for as long as the world around it resembles the one it was trained on. Asking it to keep learning requires another set of measurements. How well does it perform after one change? How much useful behavior survives repeated changes? How long does it take to adjust? Such questions leave room for simple, informative experiments in areas where claims about intelligence are otherwise difficult to compare.",
      "The distinction between remembering and remaining teachable is easy to see in a physical example. A device can retain the motions that let it pick up a familiar object, yet take much longer than it used to when learning to handle a different object. Evaluating only the first skill would give it a passing grade. Evaluating the new skill alone could miss the cost of adaptation if earlier skills disappeared. Dohare and colleagues focused their study on whether the system kept its ability to learn. That narrower result gives other researchers a basis for tests that track both adaptation and retention.",
      "In March 2025, the Association for Computing Machinery announced that Barto and Sutton would share the 2024 A.M. Turing Award for their work on the conceptual and algorithmic foundations of reinforcement learning. In 2026 UMass Amherst also recorded that the two were named recipients of the IEEE Frank Rosenblatt Award. The recognition came more than four decades after the paper about the cart and pole. A student reading that paper can still work out when a test run should count as a failure, even if the software and hardware used to reproduce the experiment have changed almost beyond recognition."
    ],
    "sources": [
      {
        "title": "Shibhansh Dohare and colleagues, “Loss of plasticity in deep continual learning”",
        "url": "https://www.nature.com/articles/s41586-024-07711-7"
      },
      {
        "title": "Association for Computing Machinery, 2024 A.M. Turing Award announcement",
        "url": "https://awards.acm.org/binaries/content/assets/press-releases/2025/march/turing-award-2024.pdf"
      },
      {
        "title": "UMass Amherst, “Andrew Barto and Richard Sutton Receive 2026 IEEE Frank Rosenblatt Award”",
        "url": "https://www.cics.umass.edu/news/barto-sutton-receive-ieee-frank-rosenblatt-award"
      },
      {
        "title": "University of Alberta, announcement of Sutton’s Turing Award",
        "url": "https://www.ualberta.ca/en/news/news-releases-and-statements/news-releases/2025/mar/u-of-a-computing-science-professor-amii-fellow-wins-nobel-prize-in-computing.html"
      }
    ]
  },
  {
    "heading": "A new lab and a robot with a joystick",
    "paragraphs": [
      "Sutton and his former doctoral student Khurram Javed left Keen and announced Oak Lab in July 2026. Their work builds on an argument the two researchers had made together about what they call big worlds. Any individual learner has only so much memory, time and computing power. It will encounter situations its model overlooked. A useful system should be able to decide what deserves attention and improve while it acts, without waiting for a team to collect a new dataset and train it from the beginning. In December 2026, Sutton remained a professor of computing science at Alberta and a founder at Openmind. His academic directory also listed a computing science course for the coming winter term.",
      "A 2026 project by Javed, Modayil, Gloria Kennickell, Sutton and Carmack moved a familiar experiment outside of the usual video-game simulator. They developed Physical Atari, a platform in which a robot uses physical controls while playing a game. In an emulator, researchers can run many games in less time than it would take to play them on the actual hardware. Physical Atari puts a learner on the clock. The system needs to observe, decide and act while the game keeps moving. The game score still gives researchers a practical measure against which to compare experiments. The platform combines a deliberately simple setting with some of the delays and constraints a real device has to face.",
      "Oak Lab outlined its approach in a November 18 research note. It wants to develop systems that can learn from incoming experience in real time without having to store and replay a large collection of past examples. It also wants more efficient ways to decide which part of a system should change after an important event. The lab describes these as goals and possible benefits. Radical Ventures confirmed its investment in December. A research platform, an investor and a plan can tell readers what Sutton and Javed are trying to build. The evidence that matters next will come from repeated tests, including the cost of a new skill in time and computation and the ability to keep that skill when the next one arrives."
    ],
    "sources": [
      {
        "title": "Oak Lab, research program and publications",
        "url": "https://oaklab.ai/"
      },
      {
        "title": "Oak Lab, “Making Learning Abundant,” November 18, 2026",
        "url": "https://oaklab.ai/posts/making-learning-abundant"
      },
      {
        "title": "Daniel Mulet, “Partnering with Rich Sutton and Oak Lab,” Radical Ventures, December 7, 2026",
        "url": "https://radical.vc/articles/partnering-with-rich-sutton-and-oak-lab/"
      },
      {
        "title": "BetaKit, “AI pioneer Richard Sutton founds new research lab”",
        "url": "https://betakit.com/ai-pioneer-richard-sutton-founds-new-research-lab/"
      },
      {
        "title": "Khurram Javed and Richard Sutton, “The Big World Hypothesis and Its Ramifications for Artificial Intelligence”",
        "url": "https://khurramjaved.com/papers/the_big_world_hypothesis.pdf"
      },
      {
        "title": "Javed, Modayil, Kennickell, Sutton and Carmack, “Physical Atari”",
        "url": "https://rlj.org/papers/javed2026physical"
      },
      {
        "title": "University of Alberta, Rich Sutton faculty directory and courses",
        "url": "https://apps.ualberta.ca/directory/person/rsutton"
      },
      {
        "title": "Openmind Research Institute, mission and founding team",
        "url": "https://www.openmindresearch.org/"
      }
    ]
  },
  {
    "heading": "Why RACH recognizes Richard Sutton",
    "paragraphs": [
      "RACH recognizes Sutton for helping turn learning by trial and error into a set of questions that researchers could test, share and teach. His work with Barto and Anderson showed how a learner could discover warning signs before a failure. His subsequent work made a change in prediction into a source of information. Tesauro, Silver and their colleagues took related ideas to problems with different rules and different demands. Sutton and Barto also gave students the tools to see those connections for themselves.",
      "The work began with unusually modest feedback. A pole fell, or a cart reached the end of its track. The program could fail many times, and the researchers could observe which parts of the process improved. Sutton’s later ambitions reach far beyond that experiment. The standard it set has stayed recognizable. Before a machine can be said to learn from its experience, someone should be able to show what happened to it, what it changed and how that change held up the next time it acted."
    ],
    "sources": [
      {
        "title": "Barto, Sutton and Anderson, “Neuronlike Adaptive Elements That Can Solve Difficult Learning Control Problems”",
        "url": "https://math-papers.github.io/2024/%2800227%29%20Neuronlike%20Adaptive%20Elements%20That%20Can%20Solve%20Difficult%20Learning%20Control%20Problems%20%281983%29.pdf"
      },
      {
        "title": "Association for Computing Machinery, 2024 A.M. Turing Award announcement",
        "url": "https://awards.acm.org/binaries/content/assets/press-releases/2025/march/turing-award-2024.pdf"
      },
      {
        "title": "Gerald Tesauro, “Temporal Difference Learning and TD-Gammon”",
        "url": "https://www.bkgm.com/articles/tesauro/tdl.html"
      },
      {
        "title": "David Silver and colleagues, “Mastering the game of Go with deep neural networks and tree search”",
        "url": "https://www.nature.com/articles/nature16961"
      },
      {
        "title": "Oak Lab, “Making Learning Abundant,” November 18, 2026",
        "url": "https://oaklab.ai/posts/making-learning-abundant"
      }
    ]
  }
];
