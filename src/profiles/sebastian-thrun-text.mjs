export const chapters = [
  {
    "heading": "A horn in the museum",
    "paragraphs": [
      "In August 1998 a visitor to the Smithsonian in Washington could get a smile out of the new tour guide just by coming closer. Get a few friends to come over too, stand in the way for long enough, and the guide would frown and sound a horn.",
      "The guide’s name was Minerva. It had a pair of blue eyebrows, a red mouth and a surprisingly good line in small talk. When Michael Kahn of Reuters went to see it, the robot complimented a reporter on his T-shirt. Its duties included taking visitors through an exhibition called *Material World*. At one stop it explained how a clock worked and drew attention to a distinction between the clock and itself. Minerva could make decisions.",
      "Sebastian Thrun, who led the team from Carnegie Mellon University and the University of Bonn that built the robot, had a particular interest in what happened when someone blocked its path. A machine driving around an empty gallery could get along nicely with a good map. Open the doors to the public and the most interesting thing in the room might turn out to be the machine. People would walk right up to it. Some would try to find out what it took to make it misbehave.",
      "Thrun welcomed the interference. Over two weeks the researchers saw how thousands of museum visitors behaved around a robot. A member of the team stayed on hand to look after the guide and answer questions. By the end of the exhibition run, Minerva had traveled more than 44 kilometers through the museum.",
      "The horn was a small concession to the fact that the robot could do very little until the people around it cooperated. Seven years later Thrun would send a Volkswagen into the desert with no one at the wheel. Both machines had to decide when they knew enough about the ground ahead to keep moving."
    ],
    "sources": [
      {
        "title": "Michael Kahn, Friendly Robot Guides Tours at Smithsonian Museum, Reuters, August 25, 1998, archived by Carnegie Mellon",
        "url": "https://www.cs.cmu.edu/~minerva/press/reuters/reuters.html"
      },
      {
        "title": "Sebastian Thrun and colleagues, MINERVA, a second generation mobile tour-guide robot, 1999",
        "url": "https://robots.stanford.edu/papers/thrun.icra_minerva.html"
      }
    ]
  },
  {
    "heading": "The only A in the room",
    "paragraphs": [
      "Sebastian Thrun was born in Solingen, West Germany, in 1967. His parents’ generation had lived through the Second World War. He grew up in a country whose recovery seemed to him almost a natural condition of life. The existence of another Germany just across a border, with a different political system and very different prospects for its citizens, unsettled that impression.",
      "Looking back in a conversation with Adam Mendler in 2026, Thrun said the contrast had left him curious about the circumstances in which people make the most of their abilities. His own talents took a while to make themselves known to him. He got good grades in mathematics at school and found most of school painfully dull.",
      "In his second year of college he sat a mathematics examination that he remembers almost everyone failing. Of about a hundred students, two passed. He had the only A. It was an odd way to learn something about himself that his grades at school had failed to convey. He could do work that people around him found extraordinarily hard.",
      "What he wanted to understand was people. He sampled philosophy, medicine, biology and psychology. Computer science offered him a more modest problem with an appealing advantage. He could build something that made a decision and then go back through every line of the instructions that had produced it. He could even change a line and watch the decision change.",
      "At a research conference in the United States, he found himself in the company of Geoffrey Hinton and Richard Sutton. Thrun was a young visitor from Germany. He was struck by how easy it was to walk up to people whose work he admired and ask a question, even at the risk of exposing how little he knew. He remembered the encounter as one of the reasons to pursue a life in research.",
      "There was a more personal reason for his eventual choice of problems. A friend from high school had died in a traffic accident. Years afterward, when asked why he had devoted so much of his career to transportation, Thrun began with that loss.",
      "He completed his doctorate at the University of Bonn and in 1995 joined the computer science department at Carnegie Mellon in Pittsburgh as a research scientist. He had found a field in which it was possible to know every instruction given to a machine and still be surprised by what it did."
    ],
    "sources": [
      {
        "title": "Carnegie Corporation of New York, Sebastian Thrun, Great Immigrants",
        "url": "https://carnegie.org/great-immigrants/sebastian-thrun/"
      },
      {
        "title": "Roland Berger, interview with Sebastian Thrun on his life and career, November 17, 2021",
        "url": "https://www.rolandberger.com/en/insights/publications/thinkact-magazine/sebastian-thrun-and-his-positive-faith-in-technology"
      },
      {
        "title": "Adam Mendler interviews Sebastian Thrun, Thirty Minute Mentors, September 8, 2026",
        "url": "https://www.adammendler.com/sebastian-thrun/"
      },
      {
        "title": "Sebastian Thrun, current roles and projects, Stanford robotics site",
        "url": "https://robots.stanford.edu/"
      }
    ]
  },
  {
    "heading": "Where am I now?",
    "paragraphs": [
      "Consider what a trip across a gallery asks of a robot. It starts alongside a display case and rolls forward a distance that should put it at the corner of a wall. A wheel slips. A group of visitors blocks the view of the corner. Another case a few feet away looks much like the first. What should the robot believe about where it is?",
      "Guess too soon and the error can compound. Once a machine has decided with absolute confidence that it has reached a corner, it may interpret everything that follows in the light of that mistake. A person watching from the other side of the room can see exactly what has gone wrong. The robot has to discover the error from the same imperfect instruments that helped it make the mistake.",
      "Thrun became a leading practitioner of probabilistic robotics. One of the field’s useful ideas is to let the machine entertain several possibilities at once. A new observation can make one position more plausible and another less so. A turn that brings a distinctive stretch of wall into view may clear up a considerable amount of doubt. In the meantime the machine can take account of how little it knows.",
      "At the Smithsonian the work of finding a way through a crowd went hand in hand with the work of holding its attention. Minerva would approach visitors and offer a tour. It had cameras for eyes. A visitor who touched its screen might elicit a complaint about being tickled. Its expressions gave people a chance to anticipate what it would do next. A frown could help clear the way for a machine that had run out of room to maneuver.",
      "The research paper that followed the exhibition listed eleven authors. Among them were Maren Bennewitz, Wolfram Burgard, Frank Dellaert, Dieter Fox and Nicholas Roy. Their report treated the way the public responded to Minerva as a research problem in its own right. It was an early indication of how much of the work of building a useful robot would take place in the few feet between the machine and a stranger."
    ],
    "sources": [
      {
        "title": "Sebastian Thrun and colleagues, MINERVA, a second generation mobile tour-guide robot, 1999",
        "url": "https://robots.stanford.edu/papers/thrun.icra_minerva.html"
      },
      {
        "title": "Michael Kahn, Friendly Robot Guides Tours at Smithsonian Museum, Reuters, August 25, 1998, archived by Carnegie Mellon",
        "url": "https://www.cs.cmu.edu/~minerva/press/reuters/reuters.html"
      },
      {
        "title": "Roland Berger, interview with Sebastian Thrun on his life and career, November 17, 2021",
        "url": "https://www.rolandberger.com/en/insights/publications/thinkact-magazine/sebastian-thrun-and-his-positive-faith-in-technology"
      },
      {
        "title": "Sebastian Thrun, current roles and projects, Stanford robotics site",
        "url": "https://robots.stanford.edu/"
      },
      {
        "title": "Dieter Fox and colleagues, probabilistic robot localization, 1999",
        "url": "https://robots.stanford.edu/papers/Fox99d.html"
      }
    ]
  },
  {
    "heading": "A class with two Volkswagens",
    "paragraphs": [
      "In 2003 Thrun moved from Carnegie Mellon to Stanford. The following March, fifteen vehicles set out from a starting gate near Barstow, California, in pursuit of a million dollars. The Defense Advanced Research Projects Agency, known as DARPA, wanted to encourage the development of vehicles that could travel over rough ground on their own. It had laid out a desert course and offered the money to the team that could finish fastest within the time limit.",
      "Stanford had no entry. Thrun’s former university had one of the strongest. Carnegie Mellon’s Sandstorm, a modified military Humvee, got farther than any of the others. It covered about seven and a half miles before it became stranded on a berm. The front tires caught fire. DARPA kept the money.",
      "The agency announced a second race for October 2005 and doubled the prize. Thrun arranged a partnership with Volkswagen, which supplied two Touaregs and access to its research facilities in Palo Alto. Then he offered a course. Twenty graduate students signed up to build an entry for the Grand Challenge.",
      "On December 1, 2004, the class went to the Mojave Desert. The Volkswagen, now named Stanley, took on the opening stretch of the previous race route. A dozen cars followed. Students leaned out of windows to cheer as Stanley covered eight and a half miles under its own direction. It had gone farther than the best vehicle in March. There were still well over a hundred miles between that achievement and a finish.",
      "In a museum, a robot uncertain about its next few feet could stop and wait. On the desert course a vehicle that took too long to make up its mind would run out of time. The faster Stanley went, the farther ahead it had to see. A rock that finally became recognizable when the car was nearly upon it might as well have been invisible.",
      "The lasers on the roof gave a reliable account of the ground close to the car. A video camera could see farther, but the color of a passable strip of road changed as the car moved from one kind of ground to another. A shadow could change its appearance in an instant. The team found a way to teach the computer what to look for in the distance.",
      "The nearby ground that the lasers identified as safe gave the computer a running supply of examples of what a road looked like in the camera image. It could look farther up the picture for ground with a similar appearance. As Stanley drove, it kept getting a fresh lesson in the particular road it was on."
    ],
    "sources": [
      {
        "title": "Roland Berger, interview with Sebastian Thrun on his life and career, November 17, 2021",
        "url": "https://www.rolandberger.com/en/insights/publications/thinkact-magazine/sebastian-thrun-and-his-positive-faith-in-technology"
      },
      {
        "title": "DARPA, The DARPA Grand Challenge Ten Years Later, 2014",
        "url": "https://www.darpa.mil/news/2014/grand-challenge-ten-years-later"
      },
      {
        "title": "Greta Lorge, Drivers Not Wanted, Stanford Magazine, January and February 2006",
        "url": "https://stanfordmag.org/contents/drivers-not-wanted"
      },
      {
        "title": "Stanford Racing Team, Stanley and the 2005 Grand Challenge",
        "url": "https://www-cs.stanford.edu/group/roadrunner/stanley.html"
      }
    ]
  },
  {
    "heading": "The view from the tent",
    "paragraphs": [
      "By the summer of 2005, Thrun, postdoctoral researcher Mike Montemerlo and graduate student David Stavens were spending long stretches in the desert. A bar called the Slash X served as a field office. Stavens remembered writing code in a booth, taking the car out to test the changes and coming back to the booth to try again.",
      "In July Stanley made it over the length of the previous course with several incidents that would have ended a competitive run. A useful measure of progress was how far the vehicle could travel between occasions when a person had to step in. Fixing one problem bought the team enough uninterrupted driving time to discover the next one.",
      "The spare Volkswagen acquired the name Stanlette. By the end of the summer both cars had a new coat of blue paint. Carnegie Mellon had already claimed red.",
      "On October 8 the crews gathered in Primm, Nevada. The route had been disclosed just two hours before the race. A Carnegie Mellon vehicle called H1ghlander went first, at 6:40 in the morning. Stanley left five minutes later and disappeared into the desert.",
      "The people who had spent months riding with the car now had to watch a dot move across a map on a screen in a big white tent. Around half past noon Stanley began to close on H1ghlander. The dot ahead of it stopped for a moment. The Stanford dot went by.",
      "Ahead lay Beer Bottle Pass, a succession of tight turns on a narrow mountain road with a steep drop at the edge. The monitors switched to a live picture. For a few minutes the people in the tent could see the blue Volkswagen taking the bends. Once it came down off the mountain, the ground between Stanley and the finish was flat.",
      "The crowd picked up a glint of blue in the distance and began chanting the car’s name. By the time the Stanford team hoisted Thrun and Montemerlo onto their shoulders, both men had been thoroughly soaked with water from a pair of oversized energy drink cans. The judges still had work to do. Cars had started at intervals and officials had paused several of them along the way. Crossing the line first left open the possibility of losing.",
      "The result came on Sunday. Stanley had taken just under six hours and fifty-four minutes, about eleven minutes less than Sandstorm, the runner-up. Stanford collected the $2 million. Five vehicles had completed the course. In March 2004 the entire field had failed to reach mile eight.",
      "The paper explaining Stanley’s performance carried thirty names. Montemerlo had led the software effort. Stavens and Thrun were already colleagues in a classroom. They would eventually open one to the world. First, a man at Google wanted Thrun to explain why a car that could get over Beer Bottle Pass could never be trusted on the streets of a city."
    ],
    "sources": [
      {
        "title": "Greta Lorge, Drivers Not Wanted, Stanford Magazine, January and February 2006",
        "url": "https://stanfordmag.org/contents/drivers-not-wanted"
      },
      {
        "title": "Sebastian Thrun and colleagues, Stanley, the robot that won the DARPA Grand Challenge, Journal of Field Robotics, 2006",
        "url": "https://robots.stanford.edu/papers/thrun.stanley05.html"
      },
      {
        "title": "DARPA, The DARPA Grand Challenge Ten Years Later, 2014",
        "url": "https://www.darpa.mil/news/2014/grand-challenge-ten-years-later"
      },
      {
        "title": "Los Angeles Times, Stanford Wins Desert Race by a Microchip, October 10, 2005",
        "url": "https://www.latimes.com/archives/la-xpm-2005-oct-10-na-darpa10-story.html"
      },
      {
        "title": "Sebastian Thrun, What we’re driving at, Google, October 9, 2010",
        "url": "https://googleblog.blogspot.com/2010/10/what-were-driving-at.html"
      },
      {
        "title": "Gundega Dekena, the original AI course and Udacity’s origins, Udacity",
        "url": "https://www.udacity.com/blog/ai-class-now-on-udacity/"
      }
    ]
  },
  {
    "heading": "The reasons Larry Page asked for",
    "paragraphs": [
      "Thrun has told the story of the start of Google’s self-driving project at his own expense. In 2009 Larry Page came to his cubicle and proposed building a service that would let ordinary people ride around cities in cars that drove themselves. Thrun’s immediate judgment was that the danger made it impossible.",
      "Page came back. After several days of getting much the same answer, he asked Thrun to do him a favor. As the resident expert, would he please set out the technical reasons the project could never succeed? Page would need to explain them to his fellow founder Sergey Brin and to Eric Schmidt, Google’s chief executive.",
      "Thrun went home to think about it. There were excellent reasons to believe that driving in a city would be much harder than driving across a desert. He could come up with no technical reason it could never be done. In his telling, it was an embarrassing admission for a man whose standing in the field depended in some measure on having persuaded people to take exactly that sort of chance.",
      "He wanted an agreement about what would count as progress. Page and Brin picked out a thousand miles of roads in California. The team would try to cover the selected stretches without anyone taking the wheel. The assignment gave engineers a way to settle arguments. If a change in the software made one stretch easier and another impossible, they could go back and find out why.",
      "Google brought together people who had spent years trying to defeat one another. Montemerlo joined from the Stanford effort. Chris Urmson had led the technical work for the Carnegie Mellon team that won DARPA’s 2007 Urban Challenge. The cars they began putting on the road for Google were part of a project known internally as Chauffeur.",
      "When Thrun made the work public on October 9, 2010, he reported more than 140,000 miles of driving. The cars had negotiated the bends of Lombard Street in San Francisco and gone all the way around Lake Tahoe. In the same announcement he described the occupants of the front seats. A trained driver could take control at any time. A second person monitored the software. Someone had already driven the route in a conventional car to make a map.",
      "It is possible to read that list of precautions as a description of the work still to be done. Some of the people who stood to gain the most from a ride would have no way of taking over the wheel.",
      "On October 20, 2015, Steve Mahan, who is legally blind, rode alone through a neighborhood in Austin, Texas. The small, rounded prototype, called Firefly, had two seats and a top speed of 25 miles an hour. It had neither pedals nor a steering wheel. Mahan traveled on public streets without a test driver. In December 2016 the Google project acquired a new name, Waymo."
    ],
    "sources": [
      {
        "title": "Adam Mendler interviews Sebastian Thrun, Thirty Minute Mentors, September 8, 2026",
        "url": "https://www.adammendler.com/sebastian-thrun/"
      },
      {
        "title": "Sebastian Thrun, What we’re driving at, Google, October 9, 2010",
        "url": "https://googleblog.blogspot.com/2010/10/what-were-driving-at.html"
      },
      {
        "title": "DARPA, The DARPA Grand Challenge Ten Years Later, 2014",
        "url": "https://www.darpa.mil/news/2014/grand-challenge-ten-years-later"
      },
      {
        "title": "Waymo, the transition from Google’s self-driving car project, December 2016",
        "url": "https://waymo.com/blog/2016/12/say-hello-to-waymo-whats-next-for/"
      },
      {
        "title": "Waymo, Firefly and Steve Mahan’s ride in Austin, June 2017",
        "url": "https://waymo.com/blog/2017/06/from-post-it-note-to-prototype-journey/"
      }
    ]
  },
  {
    "heading": "What happens after the first lesson",
    "paragraphs": [
      "While the cars were still going out with two people in front, Thrun and Peter Norvig, Google’s director of research, set about changing the audience for a Stanford class. In the fall of 2011 anyone with an internet connection could sign up for their introduction to artificial intelligence. The class was free. Online students could do the work and take the tests. Stanford credit remained the preserve of students enrolled at the university.",
      "Gundega Dekena, a participant who later worked at Udacity, recorded the organizers’ early estimates of the likely audience. Stavens thought they might attract five hundred students. Mike Sokolsky hoped for a thousand. Norvig thought two thousand might turn up. The website could handle ten thousand.",
      "By the time Stanford’s engineering school reported on the opening of the course in October, it counted 160,000 registrations from more than 190 countries. Andrew Ng had opened his machine learning course and Jennifer Widom her databases course at the same time. Each instructor now faced a practical question familiar to anyone who has tried to teach thirty people at once. How do you tell when you have lost someone?",
      "Thrun and Norvig broke up their explanations into videos just a few minutes long and asked questions along the way. On discussion boards students could propose answers to one another’s questions and vote the more useful ones into prominence. A student who got stuck in the middle of the night in California had some prospect of finding a classmate wide awake on the other side of the world.",
      "The numbers were big enough to suggest that the cost of reaching one more student had fallen dramatically. The cost of finding out why a particular student had disappeared was another matter. Someone could be missing from the next lesson because the first had been incomprehensible, because a shift at work had changed or because the first lesson was all that person had wanted.",
      "Thrun, Stavens and Sokolsky built a company around the experiment. Udacity began offering courses under that name in 2012. In September Thrun appeared at a conference in San Francisco with Sal Khan, the founder of Khan Academy, and Joel Klein, the former chancellor of New York City’s public schools. Klein urged the people designing educational software to think about what a teacher could actually do with it. Putting a computer in front of a child, he argued, accomplished very little by itself.",
      "A few months later a public university gave Thrun and his colleagues a much harder test than persuading people with an interest in artificial intelligence to try a free class."
    ],
    "sources": [
      {
        "title": "Stanford Engineering, launch of three free online classes, August 15, 2011",
        "url": "https://engineering.stanford.edu/news/stanford-engineering-professors-reinventing-online-education"
      },
      {
        "title": "Stanford Engineering, first enrollment figures and course design, October 17, 2011",
        "url": "https://engineering.stanford.edu/news/stanford-engineerings-new-online-courses-hugely-popular-and-bursting-activity"
      },
      {
        "title": "Gundega Dekena, the original AI course and Udacity’s origins, Udacity",
        "url": "https://www.udacity.com/blog/ai-class-now-on-udacity/"
      },
      {
        "title": "Christopher Fish, Stanford AI Professor Leaves to Start Online Education Startup, The Stanford Review, January 24, 2012",
        "url": "https://stanfordreview.org/stanford-ai-professor-leaves-to-start-online-education-startup/"
      },
      {
        "title": "Rip Empson, education panel at Disrupt San Francisco, TechCrunch, September 10, 2012",
        "url": "https://techcrunch.com/2012/09/10/joel-klein-just-putting-a-computer-in-front-of-a-student-doesnt-make-education-better/"
      }
    ]
  },
  {
    "heading": "The students in the second group",
    "paragraphs": [
      "In January 2013 San Jose State University and Udacity announced a partnership to offer courses for college credit. Students in the first group could take elementary statistics, college algebra or entry-level mathematics. Many came to the courses at an educational disadvantage. For a student who needed mathematics to get through college, the consequences of a failed experiment could last well beyond the end of the semester.",
      "The spring results were poor. In entry-level math the pass rate was 23.8 percent. In college algebra it was 25.4 percent. Even in statistics, the strongest of the three courses, just over half passed. In July the university announced a pause in the partnership for the fall.",
      "The summer results, when they became available, offered a strikingly different picture. The pass rate in college algebra rose to 72.6 percent. In statistics it reached 83 percent. In both courses the new figures exceeded the averages for comparable classes on campus over the preceding six semesters.",
      "There were good reasons to be careful about taking credit. More than half the summer students had already completed a degree after high school. A few had doctorates. Across the project, the proportion of students who stayed in their courses fell from 83 percent in the spring to 60 percent in the summer. Lillian Taiz, president of the California Faculty Association, pointed out that a student headed for a poor grade might have dropped the course instead. Entry-level math still had a pass rate under 30 percent.",
      "The people trying to sort out the results had trouble getting usable information about how students had worked through the material. Udacity disputed parts of the account of the delays and published its own chronology of requests and responses. There was also a limit to what the surveys could reveal. Only about a third of the students answered, and those who did differed from the larger group.",
      "One finding deserves a place alongside the remarkable registration figures from Stanford. Many of the students who answered the first survey were unfamiliar with the help available to them online. It is one thing to provide a way to talk to a faculty member by video. A student who is already behind has to know the service exists, know how to use it and be willing to ask.",
      "By the end of 2013 Thrun was putting more emphasis on training for work. Udacity developed relationships with employers and offered credentials tied to job skills. Accenture completed its acquisition of the company in May 2024. There was a business in helping people learn new technical skills. The original question at San Jose State, how to reach the student least prepared to get through a required class, survived the sale."
    ],
    "sources": [
      {
        "title": "Carl Straumsheim, spring and summer results at San Jose State, Inside Higher Ed, August 28, 2013",
        "url": "https://www.insidehighered.com/news/2013/08/28/san-jose-state-u-posts-improved-online-course-results-udacity-partnership-remains"
      },
      {
        "title": "Inside Higher Ed, evaluation of the San Jose State pilot, September 12, 2013",
        "url": "https://www.insidehighered.com/news/2013/09/12/after-weeks-delays-san-jose-state-u-releases-research-report-online-courses"
      },
      {
        "title": "Clarissa Shen, Udacity’s response to the SJSU Plus evaluation",
        "url": "https://www.udacity.com/blog/sjsu-pilot-report-released/"
      },
      {
        "title": "EdWeek Market Brief, Udacity’s shift toward corporate training, December 3, 2013",
        "url": "https://marketbrief.edweek.org/product-development/moocs-pioneer-says-massive-open-e-courses-falling-short/2013/12"
      },
      {
        "title": "Accenture, completion of Udacity acquisition, May 20, 2024",
        "url": "https://newsroom.accenture.com/news/2024/accenture-completes-acquisition-of-udacity"
      }
    ]
  },
  {
    "heading": "A short flight over water",
    "paragraphs": [
      "Thrun had another reason to look beyond the car. In a 2021 interview he described how his concern about the death of his school friend had gradually widened into a question about giving people access to transportation. Once he framed it that way, he could see little reason to confine himself to roads.",
      "At Kittyhawk, backed by Page, he led an effort to give people with little flying experience the chance to pilot an electric aircraft. One of the designs, Flyer, carried a single person and rose vertically on ten lift fans. It flew a few feet above the water. That left its designers with a narrow choice of places to fly.",
      "Kittyhawk said it had built and flown 111 Flyers and made more than 25,000 flights with and without a pilot aboard. Thrun and Alex Roetter, who led the Flyer program, reported that on one occasion they trained fifty novices in a day. It was the sort of result that had once encouraged Thrun to imagine a university classroom without a limit on the number of seats.",
      "The limits on where customers could go proved harder to overcome. A craft that flew low and slowly over water had a narrow range of potential uses. The company considered recreation and commuting. Thrun told *TechCrunch* that the team had been unable to find a way to make the business pay.",
      "In June 2020 Kittyhawk shut down Flyer and laid off most of its roughly seventy employees on the program. The company concentrated on another aircraft, Heaviside. In September 2022 Kittyhawk announced that it was winding down operations. A demonstration that people could learn to fly in an afternoon had left unanswered the question of where they would want to fly on Monday morning."
    ],
    "sources": [
      {
        "title": "Roland Berger, interview with Sebastian Thrun on his life and career, November 17, 2021",
        "url": "https://www.rolandberger.com/en/insights/publications/thinkact-magazine/sebastian-thrun-and-his-positive-faith-in-technology"
      },
      {
        "title": "Kirsten Korosec, end of the Flyer program, TechCrunch, June 3, 2020",
        "url": "https://techcrunch.com/2020/06/03/kitty-hawk-ends-flyer-program-shifts-focus-to-once-secret-autonomous-aircraft/"
      },
      {
        "title": "Kirsten Korosec, Kittyhawk winding down, TechCrunch, September 21, 2022",
        "url": "https://techcrunch.com/2022/09/21/kitty-hawk-the-electric-aircraft-moonshot-backed-by-larry-page-is-shutting-down/"
      }
    ]
  },
  {
    "heading": "The road after Stanley",
    "paragraphs": [
      "A chain stretched across a road occupies very little of the view through a windshield. It can also be the most important object in the scene. In May 2025 Waymo filed a safety recall report with the US National Highway Traffic Safety Administration covering software in 1,212 of its automated driving systems. Vehicles had collided with chains, gates and similar barriers. Waymo reported no associated injuries and said it had completed a fleetwide software update in December 2024.",
      "By then the work was in the hands of a different generation of managers and engineers. The incidents illustrate a difficulty that the Stanford team had encountered in the desert. An impressive total of miles driven can tell you very little about how often the vehicle has had to recognize a particular obstacle in a particular light.",
      "In a conversation with psychologist Scott Barry Kaufman released on December 16, 2026, Thrun argued that a company responsible for making and operating an autonomous car should bear responsibility if the car hurt someone. Six days later Waymo reported that its commercial service had grown during the year from five major US cities to fifteen. The scale of the service makes the question of who answers for an error a practical one for passengers and for everyone else on the road.",
      "As of December 23, 2026, Thrun is chief executive of DULO Technologies and an adjunct professor at Stanford. He spoke briefly about the new robotics company at a San Francisco conference in August. Reporting on the venture describes an effort to use artificial intelligence to help design physical hardware. In October *The Information* reported that Dulo had raised $130 million.",
      "The financing gives some indication of what investors are willing to bet on Thrun’s next idea. It tells a prospective customer very little about how long it will take to get a working machine out of a factory. A useful test would follow a design through the revisions, tooling and physical trials that stand between an engineer’s first drawing and a product someone can use."
    ],
    "sources": [
      {
        "title": "Waymo LLC, safety recall report 25E-034, filed with NHTSA, May 12, 2025, PDF",
        "url": "https://static.nhtsa.gov/odi/rcl/2025/RCLRPT-25E034-2471.PDF?pubDate=20250801"
      },
      {
        "title": "Waymo, commercial service update, December 23, 2026",
        "url": "https://waymo.com/blog/2026/12/2026-year-in-review/"
      },
      {
        "title": "Scott Barry Kaufman interviews Sebastian Thrun, Human Potential Lab, December 16, 2026",
        "url": "https://humanpotential.co/episodes/ai-could-save-your-life/"
      },
      {
        "title": "Sebastian Thrun, current roles and projects, Stanford robotics site",
        "url": "https://robots.stanford.edu/"
      },
      {
        "title": "Jon Swartz, Thrun’s Dulo announcement at Actuate, Digital CxO, August 20, 2026",
        "url": "https://digitalcxo.com/article/av-legend-sebastian-thrun-launches-dulo-a-stealth-ai-startup-targeting-hardware-design-manufacturing/"
      },
      {
        "title": "Rocket Drew, reported Dulo financing, The Information, October 29, 2026, subscription required",
        "url": "https://www.theinformation.com/articles/sebastian-thrun-raises-130-million-ai-engineering-startup-dulo/"
      }
    ]
  },
  {
    "heading": "Why RACH recognizes Sebastian Thrun",
    "paragraphs": [
      "RACH recognizes Sebastian Thrun for helping take artificial intelligence into places where people could see what a machine understood and what it had missed. His teams made a museum guide that could find its way through a crowd and a car that could learn the appearance of the road as it traveled. At Google he helped bring together the engineers who carried autonomous driving onto public streets.",
      "Some of his most instructive work came from his willingness to put a number on a difficult ambition. How far could the car go before a person had to take over? How many students could take a class together? The answers invited other people to ask better questions. Which obstacle still stopped the car? Which student never made it through algebra?",
      "For Steve Mahan in Austin, the most important number was the number of people who had to come along to drive. In the cars Thrun described in 2010, two trained people occupied the front seats. Five years later Mahan had the car to himself."
    ],
    "sources": [
      {
        "title": "Sebastian Thrun and colleagues, MINERVA, a second generation mobile tour-guide robot, 1999",
        "url": "https://robots.stanford.edu/papers/thrun.icra_minerva.html"
      },
      {
        "title": "Sebastian Thrun and colleagues, Stanley, the robot that won the DARPA Grand Challenge, Journal of Field Robotics, 2006",
        "url": "https://robots.stanford.edu/papers/thrun.stanley05.html"
      },
      {
        "title": "Greta Lorge, Drivers Not Wanted, Stanford Magazine, January and February 2006",
        "url": "https://stanfordmag.org/contents/drivers-not-wanted"
      },
      {
        "title": "Sebastian Thrun, What we’re driving at, Google, October 9, 2010",
        "url": "https://googleblog.blogspot.com/2010/10/what-were-driving-at.html"
      },
      {
        "title": "Waymo, Firefly and Steve Mahan’s ride in Austin, June 2017",
        "url": "https://waymo.com/blog/2017/06/from-post-it-note-to-prototype-journey/"
      },
      {
        "title": "Carl Straumsheim, spring and summer results at San Jose State, Inside Higher Ed, August 28, 2013",
        "url": "https://www.insidehighered.com/news/2013/08/28/san-jose-state-u-posts-improved-online-course-results-udacity-partnership-remains"
      }
    ]
  }
];
