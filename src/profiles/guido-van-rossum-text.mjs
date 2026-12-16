export const chapters = [
  {
    "heading": "The two questions he left behind",
    "paragraphs": [
      "On July 12, 2018, Guido van Rossum sent an email to the people who could change the Python programming language. The subject was “Transfer of power.” Anyone reading down the message to find the name of the next person in charge would have searched in vain.",
      "Python’s developers had spent months in an argument about two punctuation marks. Put a colon beside an equals sign and a programmer could give a result a name in the middle of a calculation. The proposal had gone through. Van Rossum had helped write it. He also had the final say over whether to accept it, and he wanted to give up that power.",
      "He told the other developers he would still write code and could spend more time helping people learn their way around the project. They already handled most of the daily decisions without him. He singled out two problems they would have to solve for themselves. Who would decide which proposals became part of Python? And who would get to join the group making those decisions?",
      "For years the community had called him its Benevolent Dictator for Life. He was leaving the most powerful job in a community he intended to keep living in.",
      "One reason the argument had been so hard to settle was that both sides cared about the same person. Somewhere, possibly years later, a programmer would come across that pair of punctuation marks in someone else’s work and have to figure out what the author meant. Van Rossum had been thinking about the needs of that reader since the days when a computer delivered his mistakes to a numbered cubbyhole."
    ],
    "sources": [
      {
        "title": "Guido van Rossum, “Transfer of power,” July 12, 2018, reproduced by LWN",
        "url": "https://lwn.net/Articles/759654/"
      },
      {
        "title": "Jake Edge, “Python post-Guido,” LWN, July 17, 2018",
        "url": "https://lwn.net/Articles/759756/"
      },
      {
        "title": "Chris Angelico, Tim Peters and Guido van Rossum, PEP 572, Assignment Expressions",
        "url": "https://peps.python.org/pep-0572/"
      }
    ]
  },
  {
    "heading": "A small nuisance on a punched card",
    "paragraphs": [
      "Guido van Rossum was born in The Hague in 1956, the eldest of three children. His mother had trained as a teacher. His father worked as a draftsman and took evening classes to qualify as an architect. The family rented two rooms when Guido was born. A better job for his father eventually took them to Haarlem.",
      "Both parents had grown up under German occupation. In a long conversation with the computer historian Hansen Hsu, Van Rossum remembered how often the war came up at home, in stories and in the judgments people made about one another. His mother’s pacifism made a lasting impression on him. His memories of his own childhood had a quieter rhythm. There were compulsory family excursions on bicycles, books in Dutch translation and, for a time, a secondhand television that picked up one channel.",
      "Around the age of ten he got an electronics kit. He went on designing digital circuits of increasing complexity through high school, with more enthusiasm for working out the design than skill with a soldering iron. At school he loved Dutch literature enough to consider studying it at university. He chose mathematics and entered the University of Amsterdam in 1974.",
      "He had already worked ahead so far in school that much of the first year looked familiar. Then came a rude surprise. He remembered other students recommending group theory with an enthusiasm he could barely understand. The subject raced away from him. By then he had discovered another reason to spend time at the university.",
      "In the computer center he punched a program into cards, added a card identifying his account and handed the deck to an operator. The computer put his job in a queue. Later he could collect a printout and find out what had gone wrong. His allowance of computer time bought him a great many attempts. In the basement between runs he met more experienced students and fell into arguments about programming languages.",
      "One difference between two of them stuck with him. In the version of ALGOL 60 he used, typing the word BEGIN to open a block of instructions also meant punching quotation marks around it. Pascal let him leave them out. In exchange, a Pascal programmer gave up the freedom to call a variable BEGIN. He could live with that loss. He had to punch the quotation marks every time he opened a block."
    ],
    "sources": [
      {
        "title": "Hansen Hsu, Computer History Museum oral history of Guido van Rossum, part one, 2018",
        "url": "https://archive.computerhistory.org/resources/access/text/2018/07/102738719-05-01-acc.pdf"
      },
      {
        "title": "Guido van Rossum, biographical account and employment dates",
        "url": "https://gvanrossum.github.io/bio.html"
      }
    ]
  },
  {
    "heading": "A language in his luggage",
    "paragraphs": [
      "After earning a master’s degree in mathematics and computer science, Van Rossum went to work as a junior programmer at CWI, the Dutch research institute in Amsterdam. Lambert Meertens, Leo Geurts and Steven Pemberton were developing a language that would let people with little programming experience, including working scientists, write useful programs. They called it ABC.",
      "ABC gave its users powerful tools from the first day. A person could work with a list of values or look something up in a table without first having to describe how the computer should organize the memory underneath. Even the blank space along the left edge of a program did useful work.",
      "Imagine a program that checks whether a shipment has arrived. If it has, the program should update the inventory and send a receipt. In some languages the programmer could line up those two instructions neatly under the test, miss a brace and leave the computer free to send a receipt every time it checked, even when nothing had arrived. Van Rossum remembered spending afternoons chasing bugs of that kind. In ABC the indentation itself told the computer which instructions belonged together.",
      "Getting ABC into someone else’s hands was considerably harder. Van Rossum remembered packing a reel of nine-track magnetic tape for a vacation in the United States in the mid-1980s. He had the contact details of a few people who had expressed interest by email. Even with the tape, a prospective user needed the right combination of computer, operating system and tools to get ABC running.",
      "Many of the small computers its intended audience could afford lacked the power to run it well. People with access to bigger Unix machines already had tools they liked. And when a programmer found something missing in ABC, adding it was extraordinarily difficult.",
      "Van Rossum was sorry to see the project end. He would soon miss the ease of writing a program in ABC."
    ],
    "sources": [
      {
        "title": "CWI, interview with Guido van Rossum, November 15, 2019",
        "url": "https://www.cwi.nl/en/stories/interview-guido-van-rossum-201cid-rather-write-code-than-papers201d/"
      },
      {
        "title": "Hansen Hsu, Computer History Museum oral history of Guido van Rossum, part one, 2018",
        "url": "https://archive.computerhistory.org/resources/access/text/2018/07/102738719-05-01-acc.pdf"
      },
      {
        "title": "Python documentation, design origins and early releases",
        "url": "https://docs.python.org/3/faq/general.html"
      },
      {
        "title": "Guido van Rossum, biographical account and employment dates",
        "url": "https://gvanrossum.github.io/bio.html"
      }
    ]
  },
  {
    "heading": "The backup program",
    "paragraphs": [
      "His next assignment involved Amoeba, an operating system designed to make a collection of networked computers work together. Andrew Tanenbaum at the Vrije Universiteit in Amsterdam and Sape Mullender at CWI were leading the research. Van Rossum helped write the applications that would let people actually use the system.",
      "Consider the job of making a backup. A program has to travel through the filing system, find files and work out which ones have changed. Van Rossum knew how to do the job in C. He also knew how much painstaking work it took to express a series of fairly ordinary decisions in that language and how many opportunities it gave him to make mistakes. The usual Unix tool for stringing commands together, the Bourne shell, had trouble reaching the special operations Amoeba offered.",
      "ABC would have made the decisions easy to write. It would have left him stranded at precisely the point where he needed to talk to Amoeba.",
      "Over the Christmas break in 1989 he started building a language of his own. He remembered beginning with the part that scans a stream of characters and recognizes the individual pieces of a program, much as a reader picks out words and punctuation in a sentence. Early in 1990 he connected the machinery for recognizing grammatical structures to an interpreter that could carry out the instructions.",
      "He was reading scripts from the British comedy series *Monty Python’s Flying Circus*. Python was short, distinctive and sufficiently mysterious for his purposes. Colleagues began trying it and telling him what needed work.",
      "He made one decision that would carry the language far beyond the lab. He could have built the special commands for Amoeba straight into Python. Instead he made room for programmers to add sets of operations in separate modules. His group could supply a module that knew how to work with Amoeba’s files and network. Someone else could write a module for a machine he had never seen.",
      "On February 20, 1991, by his later chronology, he posted Python version 0.9.0 to a Usenet discussion group called alt.sources. This time the program could cross the Atlantic without him."
    ],
    "sources": [
      {
        "title": "Hansen Hsu, Computer History Museum oral history of Guido van Rossum, part one, 2018",
        "url": "https://archive.computerhistory.org/resources/access/text/2018/07/102738719-05-01-acc.pdf"
      },
      {
        "title": "CWI, interview with Guido van Rossum, November 15, 2019",
        "url": "https://www.cwi.nl/en/stories/interview-guido-van-rossum-201cid-rather-write-code-than-papers201d/"
      },
      {
        "title": "Python documentation, design origins and early releases",
        "url": "https://docs.python.org/3/faq/general.html"
      },
      {
        "title": "Guido van Rossum, A Brief Timeline of Python",
        "url": "https://gvanrossum.github.io/python-history/a-brief-timeline-of-python.html"
      }
    ]
  },
  {
    "heading": "The people on the other end",
    "paragraphs": [
      "For a while Van Rossum could read every proposed change and answer the mail himself. Even so, he often knew very little about the institutions behind the addresses in his inbox. He was surprised to discover that people at the National Institute of Standards and Technology in Maryland had taken an interest in Python. Years later he was still hazy about what they had wanted to do with it.",
      "In November 1994 NIST hosted the first Python workshop. The surviving attendance list puts Van Rossum’s address at CWI a few lines away from Jim Fulton’s at the U.S. Geological Survey. Researchers from Virginia and engineers from private companies appear alongside the government scientists. Near the top of the list, with an address in Reston, was Barry Warsaw. A quarter of a century later he and Van Rossum would serve together on Python’s first elected steering council.",
      "Two programmers from the Corporation for National Research Initiatives saw a use for the machinery inside Python that executes a program. They met Van Rossum in Maryland. He went home to the Netherlands with a job offer and moved to Reston, Virginia, in 1995. In his recollection, the particular research idea that had helped get him hired came to very little. Other projects at the institute took up Python.",
      "The language was becoming a curious piece of property. An employer could pay the people who maintained it, while an increasingly large group of people outside the company depended on being able to use and change it. In 2000 the core team moved twice, first to BeOpen.com and then to Digital Creations, the company that became Zope Corporation.",
      "In 2001 a new nonprofit, the Python Software Foundation, took on the job of holding intellectual property for the project. The distinction between the organization that paid Van Rossum’s salary and the one that held rights to Python would matter through several more changes of employer."
    ],
    "sources": [
      {
        "title": "Hansen Hsu, Computer History Museum oral history of Guido van Rossum, part one, 2018",
        "url": "https://archive.computerhistory.org/resources/access/text/2018/07/102738719-05-01-acc.pdf"
      },
      {
        "title": "Hansen Hsu, Computer History Museum oral history of Guido van Rossum, part two, 2018",
        "url": "https://archive.computerhistory.org/resources/access/text/2018/07/102738761-05-01-acc.pdf"
      },
      {
        "title": "First Python workshop, list of participants, November 1994",
        "url": "https://legacy.python.org/workshops/1994-11/attendees.html"
      },
      {
        "title": "Python Software Foundation, History and License",
        "url": "https://docs.python.org/3/license.html"
      },
      {
        "title": "CWI, interview with Guido van Rossum, November 15, 2019",
        "url": "https://www.cwi.nl/en/stories/interview-guido-van-rossum-201cid-rather-write-code-than-papers201d/"
      },
      {
        "title": "PEP 8100, results of the first steering council election",
        "url": "https://peps.python.org/pep-8100/"
      }
    ]
  },
  {
    "heading": "From a workshop address to a black hole",
    "paragraphs": [
      "Jim Fulton, whose name appears on that Maryland attendance list, had worked on a way to handle arrays of numbers in Python. In 1995 Jim Hugunin, a graduate student at MIT, drew on Fulton’s work to build a package called Numeric. Paul Dubois at Lawrence Livermore National Laboratory later took over its maintenance.",
      "An array can hold the brightness measured at every point in an image. A scientist who wants to subtract a background reading from each point can describe that operation once for the whole array. The library underneath can do the repetitive arithmetic in fast, compiled code. A researcher can change the calculation and try it again without rewriting that machinery.",
      "The freedom to build separate tools also left researchers with competing ones. At the Space Telescope Science Institute, Jay Todd Miller built much of a second package, Numarray, from a prototype by Perry Greenfield. Scientists now had two communities developing different ways to do much the same work. In 2005 Travis Oliphant led the effort to bring them together in NumPy.",
      "In 2019 the Event Horizon Telescope collaboration published the first image of a black hole, at the center of the galaxy M87. The bright ring came from measurements made by radio telescopes separated by enormous distances. Recovering an image from those scattered samples required choices about how to fill in missing information. The researchers had to establish how much of the ring came from the sky and how much might come from those choices.",
      "Four teams initially worked without seeing one another’s images. The collaboration also tested three sets of imaging software against simulated observations for which the underlying pictures were known. One of the three, eht-imaging, used NumPy arrays to carry measurements through calibration and reconstruction. Other Python tools helped align images and convert between coordinate systems. The ring’s diameter held up across different reconstructions.",
      "Van Rossum had no role in reconstructing that image. His contribution came decades earlier, when he gave programmers a practical way to connect the language they used to describe a problem with specialized tools that could do the calculations. The scientists could build on one another’s work without asking him to become an astronomer."
    ],
    "sources": [
      {
        "title": "First Python workshop, list of participants, November 1994",
        "url": "https://legacy.python.org/workshops/1994-11/attendees.html"
      },
      {
        "title": "Charles R. Harris and colleagues, Array Programming with NumPy, author manuscript, 2020",
        "url": "https://arxiv.org/abs/2006.10256"
      },
      {
        "title": "Event Horizon Telescope Collaboration, Imaging the Central Supermassive Black Hole, 2019",
        "url": "https://arxiv.org/abs/1906.11241"
      }
    ]
  },
  {
    "heading": "A familiar pattern of colors",
    "paragraphs": [
      "At Google, where he went to work in 2005, Van Rossum found another way to make a program easier for the next person to read. Every change an engineer proposed had to pass before another pair of eyes. The mechanics of that exchange could occupy three different applications.",
      "A reviewer might open one tool to see the changes highlighted in red and green, a second to read the surrounding code and a third to write an email. The author then had to match each observation in the message to the right spot in the program. By the time a second version came around, both people had already invested considerable effort in keeping track of what they were talking about.",
      "Neal Norwitz, a colleague who also worked on Python, suggested bringing the pieces together on a web page. A reviewer could click on the line that needed attention and leave a comment right there. Van Rossum took it on as a first assignment. The project occupied much of the next two years.",
      "He called the tool Mondrian. He had an unusually direct way of judging how far it had spread. Walking through another Google office, he recalled, he could pick out the distinctive colors of his own application on screen after screen.",
      "Eventually more of the job involved keeping the service running. Van Rossum readily admitted to Hsu that operations had never been his strength. He moved to the App Engine team, working on a service that let developers run their own applications on Google’s infrastructure. During his years at Google, a change to Python itself handed programmers a much bigger job."
    ],
    "sources": [
      {
        "title": "Guido van Rossum, biographical account and employment dates",
        "url": "https://gvanrossum.github.io/bio.html"
      },
      {
        "title": "Hansen Hsu, Computer History Museum oral history of Guido van Rossum, part two, 2018",
        "url": "https://archive.computerhistory.org/resources/access/text/2018/07/102738761-05-01-acc.pdf"
      }
    ]
  },
  {
    "heading": "The cost of a cleaner language",
    "paragraphs": [
      "On December 3, 2008, Python 3.0 arrived. A program that ran perfectly well in Python 2 could fail the moment its owner tried to run it with the new interpreter. Even a familiar instruction for printing a line of text might need a pair of parentheses.",
      "A less visible change concerned what the machine thought a piece of text was. Consider a file containing a name with an accented letter. A program reading the file receives a sequence of bytes. To recover the name, it needs to know how the writer encoded those characters. Guess wrong and a person’s name can come out mangled. In Python 2 some operations mixed strings of bytes and Unicode text, letting the system try to work out a conversion. Simple test cases could sail through until someone supplied a name the implicit conversion could not handle.",
      "Python 3 drew a firm distinction. Programmers had to make the conversion explicit when moving between the two. Van Rossum described the break with older code as a collective decision by the core developers. He was careful, looking back, about claiming it had been inevitable. They wanted to repair design problems and could see no satisfactory way to introduce some of the repairs gradually.",
      "A student starting a new project could learn one consistent way to handle text. A maintainer might have to inspect years of code and then wait for the authors of several other packages to do the same.",
      "Van Rossum got to see the bill up close. In 2013 he joined Dropbox, where the desktop application alone had more than a million lines of Python. According to engineers Max Bélanger and Damien DeVille, work on the move to Python 3 began in 2015. Some of the tools that bundled the application for distribution could not handle the new version. The team had to change how it built the product before it could safely change how it ran.",
      "For a time Dropbox could ship two versions of Python inside the application and decide which one to load as it started. Engineers tested the change on employees, then on some volunteers using advance versions, and finally on ordinary customers. They investigated and fixed migration bugs before expanding the group. The rollout alone took seven months. The engineers reported its completion in September 2018 and credited dozens of contributors, Van Rossum among them.",
      "The Python project ended support for Python 2 on January 1, 2020, more than eleven years after Python 3 appeared. The desktop migration makes a strong case for counting the labor of adoption whenever a designer calculates the value of a cleaner rule."
    ],
    "sources": [
      {
        "title": "Guido van Rossum, A Brief Timeline of Python",
        "url": "https://gvanrossum.github.io/python-history/a-brief-timeline-of-python.html"
      },
      {
        "title": "Python 3.0 release notes, incompatibilities and text handling",
        "url": "https://docs.python.org/3/whatsnew/3.0.html"
      },
      {
        "title": "Hansen Hsu, Computer History Museum oral history of Guido van Rossum, part two, 2018",
        "url": "https://archive.computerhistory.org/resources/access/text/2018/07/102738761-05-01-acc.pdf"
      },
      {
        "title": "Max Bélanger and Damien DeVille, Dropbox’s desktop migration, September 2018",
        "url": "https://dropbox.tech/application/how-we-rolled-out-one-of-the-largest-python-3-migrations-ever"
      },
      {
        "title": "Python Software Foundation, Sunsetting Python 2",
        "url": "https://www.python.org/doc/sunset-python-2/"
      },
      {
        "title": "Guido van Rossum, biographical account and employment dates",
        "url": "https://gvanrossum.github.io/bio.html"
      }
    ]
  },
  {
    "heading": "A second experiment at Dropbox",
    "paragraphs": [
      "A conversation at the 2013 PyCon conference in Santa Clara offered Van Rossum a different way to change the language. Jukka Lehtosalo had been doing research on how to detect mistakes in a program before running it. He had built a checker for an experimental language of his own. What he lacked was a supply of large, real programs on which to test his ideas.",
      "He adapted the checker to Python, with a few changes to the way people wrote their code. At the conference Van Rossum persuaded him to give up that last part. Python 3 already let people attach notes to the inputs and outputs of a function. A checking tool could give those notes an agreed meaning. A program carrying the extra information would still be ordinary Python.",
      "Imagine a routine that takes a customer number and returns a shipping address. A colleague accidentally gives it the customer’s name. With suitable annotations a checker can flag the mistake while the colleague is still editing the program. The annotations also tell another engineer what to supply without making her search through all the places where the routine gets used.",
      "Van Rossum persuaded Lehtosalo to join Dropbox. An internal experiment in 2014 gave them reason to keep going. Together with Łukasz Langa they wrote the proposal that standardized type hints for Python 3.5 in 2015. People could adopt them one function at a time. Python itself would ordinarily run the program without checking those promises.",
      "There were limits. A checker could miss a mistake in an unannotated part of the program. Some libraries did things while running that were hard to describe in advance. Dropbox engineers had to teach the checker, mypy, about particular libraries and devise ways to collect information from older code.",
      "In September 2019 Lehtosalo reported that in about three years the company had brought nearly four million lines in its largest back-end repository under static typing. The number measures how much code the team covered. It says little by itself about how many bugs escaped. What the experiment established was that a large organization could add a new discipline to a working system in installments."
    ],
    "sources": [
      {
        "title": "Jukka Lehtosalo, type checking at Dropbox, September 2019",
        "url": "https://dropbox.tech/application/our-journey-to-type-checking-4-million-lines-of-python"
      },
      {
        "title": "Guido van Rossum, Jukka Lehtosalo and Łukasz Langa, PEP 484, Type Hints",
        "url": "https://peps.python.org/pep-0484/"
      },
      {
        "title": "Guido van Rossum, biographical account and employment dates",
        "url": "https://gvanrossum.github.io/bio.html"
      }
    ]
  },
  {
    "heading": "Who gets a vote",
    "paragraphs": [
      "The punctuation that finally exhausted Van Rossum in 2018 acquired a nickname. In the symbol := programmers saw the eyes and tusks of a walrus.",
      "Suppose a program searches a letter for a tracking number. If it finds one, it needs the result of the search to look up a parcel. The programmer can save the result on one line and test it on the next. The walrus operator lets the programmer save the result inside the test. In a series of searches, each tried only if the last one fails, that can make the order of the alternatives much easier to see.",
      "It also gives a writer license to tuck an important change to the program’s state deep inside an expression. A reader scanning for the line where a value was assigned can miss it. The proposal’s own authors, Chris Angelico, Tim Peters and Van Rossum, recommended using a separate statement when either form would serve equally well. They advised writers to split the code up if the order of events was at all doubtful.",
      "How much restraint should the language demand of its users? An old virtue of Python was that a beginner could make a fair guess about what an unfamiliar stretch of code did. Each new way to express a familiar idea added something that reader might have to learn. Yet the authors had examples where existing practice encouraged programmers to repeat work or bury a simple sequence of decisions under layers of indentation.",
      "Jake Edge, covering the dispute for *LWN*, described a discussion that kept circling back over ground the authors thought they had covered. Van Rossum’s departure left the group to debate whether to elect a small body or put individual changes to a vote. Brett Cannon argued that having a consistent example of how people should behave had itself been valuable.",
      "The core developers settled on a five-person steering council. They gave it broad authority, encouraged it to seek agreement and built in a way to remove it by a vote of no confidence. In the first election, which closed in February 2019, they chose Cannon, Alyssa Coghlan, Barry Warsaw, Carol Willing and Guido van Rossum.",
      "Van Rossum received 45 votes, more than any other candidate. Once elected, he had one vote, just like each of the other four. The rules also give the core team a direct say in who can join it. A candidate needs at least two-thirds support in a vote open for a week, and the council can veto the result."
    ],
    "sources": [
      {
        "title": "Chris Angelico, Tim Peters and Guido van Rossum, PEP 572, Assignment Expressions",
        "url": "https://peps.python.org/pep-0572/"
      },
      {
        "title": "Guido van Rossum, “Transfer of power,” July 12, 2018, reproduced by LWN",
        "url": "https://lwn.net/Articles/759654/"
      },
      {
        "title": "Jake Edge, “Python post-Guido,” LWN, July 17, 2018",
        "url": "https://lwn.net/Articles/759756/"
      },
      {
        "title": "Python core team, PEP 13, Python Language Governance",
        "url": "https://peps.python.org/pep-0013/"
      },
      {
        "title": "PEP 8100, results of the first steering council election",
        "url": "https://peps.python.org/pep-8100/"
      },
      {
        "title": "Guido van Rossum interviews Brett Cannon, March 6, 2026",
        "url": "https://gvanrossum.github.io/interviews/BrettCannon.html"
      }
    ]
  },
  {
    "heading": "A faster interpreter",
    "paragraphs": [
      "Van Rossum retired from Dropbox in October 2019. In 2020 he went back to work, this time as a distinguished engineer at Microsoft. In May 2021 he introduced a project with Mark Shannon and Eric Snow to make CPython, the most widely used implementation of the language, faster. Shannon had a plan. The team initially aimed to double performance for version 3.11.",
      "One part of the plan took advantage of a difference between what a program can do and what it usually does. A plus sign in Python can add two integers or join two pieces of text. The general machinery for carrying out that instruction has to be prepared for both and for many other possibilities. But a particular line in a program might spend all afternoon adding integers.",
      "The new interpreter could watch a frequently executed instruction and substitute a quicker version suited to the values it kept seeing. If the pattern changed, it could switch back. Shannon and Brandt Bucher implemented the specialization work with help from Irit Katriel and Dennis Sweeney.",
      "The release figures for Python 3.11 give a useful measure of the distance between the ambition and the result. Across the project’s standard benchmarks the team reported an average speedup of 1.25 times over Python 3.10. That fell well short of doubling speed. It still meant a programmer could get a substantial improvement simply by running the same code with a new interpreter. How much time an individual user saved depended on where the program spent its time."
    ],
    "sources": [
      {
        "title": "Guido van Rossum, biographical account and employment dates",
        "url": "https://gvanrossum.github.io/bio.html"
      },
      {
        "title": "The Register, interview with Mark Shannon about Faster Python, May 2021",
        "url": "https://www.theregister.com/software/2021/05/19/faster-python-mark-shannon-author-of-newly-endorsed-plan-speaks-to-the-register/1270338"
      },
      {
        "title": "Python 3.11 release notes, Faster CPython and benchmarks",
        "url": "https://docs.python.org/3/whatsnew/3.11.html"
      }
    ]
  },
  {
    "heading": "The interviewer changes chairs",
    "paragraphs": [
      "As of December 16, 2026, Van Rossum is retired. He left his position at Microsoft this year and describes himself as Python’s Benevolent Dictator for Life emeritus. In a conversation recorded at PyCon Africa and posted in October, he discussed the tradeoffs between performance and simplicity and what beginners should learn about type hints. His own publishing project this year has taken him back to the people who built the language with him.",
      "After a screening of a documentary about Python, some veterans began remembering colleagues who had been left out of the film. Van Rossum had already spent hours telling his version of events to the Computer History Museum. He decided to try being the interviewer. He prefers reading to listening to podcasts, so he has been publishing the conversations in writing.",
      "In an interview published in February, Thomas Wouters told him about finishing another programmer’s early attempt to add operations such as += to Python. Van Rossum had helped him through design choices he had been afraid to make. Decades later the two were still discussing a peculiar case in which a programmer could get an error message and find that the list he was working on had changed anyway.",
      "In the March installment, Cannon told Van Rossum how he had got to know the developers. He had volunteered to take over the job of summarizing their email discussions. He was reading the messages anyway. Writing accounts for other people gave him a reason to ask basic questions. Eventually he offered to fix a problem and explained that someone else would have to put the change into the project. As Cannon remembered it, Van Rossum was surprised to learn he still lacked that permission. Cannon made his first direct contribution with those privileges on April 18, 2003.",
      "Sixteen years later the two were elected to the same council. Here was one answer to the question Van Rossum had left in his resignation email about where the next decision makers would come from.",
      "In early December, Van Rossum made a small request on GitHub about a file in the ActiveState/code project. Would someone break the long lines in the license file so a person could read it comfortably in a plain terminal? More than half a century after he first punched a program into cards in Amsterdam, he was still paying attention to where a line ends."
    ],
    "sources": [
      {
        "title": "Guido van Rossum, current work and retirement statement",
        "url": "https://gvanrossum.github.io/"
      },
      {
        "title": "Guido van Rossum, biographical account and employment dates",
        "url": "https://gvanrossum.github.io/bio.html"
      },
      {
        "title": "Guido van Rossum, interviews with early Python contributors, series preface and index",
        "url": "https://gvanrossum.github.io/interviews/index.html"
      },
      {
        "title": "Guido van Rossum interviews Brett Cannon, March 6, 2026",
        "url": "https://gvanrossum.github.io/interviews/BrettCannon.html"
      },
      {
        "title": "Guido van Rossum interviews Thomas Wouters, February 28, 2026",
        "url": "https://gvanrossum.github.io/interviews/ThomasWouters.html"
      },
      {
        "title": "Ssali Jonathan, recorded conversation with Guido van Rossum at PyCon Africa, posted October 13, 2026",
        "url": "https://www.youtube.com/watch?v=4z4H_ZX8Hkk"
      },
      {
        "title": "Guido van Rossum, ActiveState issue 351 on terminal readability, December 2026",
        "url": "https://github.com/ActiveState/code/issues/351"
      }
    ]
  },
  {
    "heading": "Why RACH recognizes Guido van Rossum",
    "paragraphs": [
      "RACH recognizes Guido van Rossum for creating Python and for giving people in widely different fields a practical way to build on one another’s work. He carried a lesson from ABC into Python. Readers trust the way a programmer lines up instructions, and the computer should follow the same cues. He left room for specialists to supply the operations their own work demanded.",
      "The astronomers who reconstructed the image of a black hole made use of that freedom. The Dropbox engineers who rebuilt their desktop software lived with the obligations that came with Python’s success. Once people have built their working lives around a tool, even a good change can cost them years.",
      "One of Van Rossum’s most useful examples came after he gave up the last word. He stood for election, served alongside his peers and eventually sat down to ask them how they had found their way in."
    ],
    "sources": [
      {
        "title": "Python documentation, design origins and early releases",
        "url": "https://docs.python.org/3/faq/general.html"
      },
      {
        "title": "Charles R. Harris and colleagues, Array Programming with NumPy, author manuscript, 2020",
        "url": "https://arxiv.org/abs/2006.10256"
      },
      {
        "title": "Event Horizon Telescope Collaboration, Imaging the Central Supermassive Black Hole, 2019",
        "url": "https://arxiv.org/abs/1906.11241"
      },
      {
        "title": "Max Bélanger and Damien DeVille, Dropbox’s desktop migration, September 2018",
        "url": "https://dropbox.tech/application/how-we-rolled-out-one-of-the-largest-python-3-migrations-ever"
      },
      {
        "title": "PEP 8100, results of the first steering council election",
        "url": "https://peps.python.org/pep-8100/"
      },
      {
        "title": "Guido van Rossum, interviews with early Python contributors, series preface and index",
        "url": "https://gvanrossum.github.io/interviews/index.html"
      }
    ]
  }
];
