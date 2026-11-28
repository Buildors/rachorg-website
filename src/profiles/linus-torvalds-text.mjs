export const chapters = [
  {
    "heading": "Two letters on a screen in Helsinki",
    "paragraphs": [
      "One day in 1991, Linus Torvalds showed his friend Lars Wirzenius a program running on his home computer in Helsinki. A stream of A’s appeared on the screen and gave way to a stream of B’s. Torvalds had made the processor switch between two tasks, each responsible for printing one of the letters. To Wirzenius, who had been discussing operating systems with him at the university, what mattered was the moment the letters changed. The computer was taking turns under rules his friend had written. For the time being, that was all it did.",
      "Linus Benedict Torvalds was born in Helsinki on December 28, 1969. He grew up in Finland’s Swedish-speaking minority and went to school in Swedish. Journalism ran through the family. His father was a journalist, his mother translated material and prepared graphics for a newspaper, and his paternal grandfather had been a newspaper editor. Linus lived with his mother and his grandparents for part of his childhood. His maternal grandfather, Leo Törnqvist, a professor of statistics at the University of Helsinki, taught him mathematics.",
      "Törnqvist bought a Commodore VIC-20 for his calculations. He wrote programs on paper and let his grandson type them in. Torvalds could never be sure how much help his grandfather needed and how much he simply wanted the boy to have a turn. The statistics held little appeal. A computer magazine offered something else to type, a game whose rules he could understand and change. By his own reckoning, he was writing programs of his own at about twelve or thirteen.",
      "One of them began with the problem of making the picture move sideways on the VIC-20. Once Torvalds had worked out how to make the screen scroll, he gave the player a little submarine to steer past fish. He recalled scarcely playing the game himself. What he had wanted to find out was whether he could get the picture to move smoothly enough to make the game possible."
    ],
    "sources": [
      {
        "title": "Computer History Museum, Linus Torvalds in conversation with Grady Booch",
        "url": "https://archive.computerhistory.org/resources/access/text/2012/10/102658325-05-01-acc.pdf"
      },
      {
        "title": "Marjorie Richardson, interview with Linus Torvalds for Linux Journal",
        "url": "https://www.linuxjournal.com/article/3655"
      },
      {
        "title": "Lars Wirzenius, “The early days of Linux,” LWN",
        "url": "https://lwn.net/Articles/928581/"
      },
      {
        "title": "Linux Journal, Lars Wirzenius on the first demonstrations",
        "url": "https://www.linuxjournal.com/article/5048"
      },
      {
        "title": "Linus Torvalds, collected July, August and October 1991 Usenet messages",
        "url": "https://www.cs.cmu.edu/~awb/linux.history.html"
      }
    ]
  },
  {
    "heading": "What the Sinclair QL taught him",
    "paragraphs": [
      "As a teenager Torvalds bought a Sinclair QL. It was a British machine with a Motorola processor, and in Finland he had trouble finding programs for it. He spent much of his time writing the software he wanted to use. By the time he enrolled at the University of Helsinki in 1988, he already knew a good deal about programming close to the hardware. He still considered majoring in mathematics. One of his high-school teachers had written a textbook and then declined to use it in class. He handed out his notes so that the students could listen and think. Torvalds credited him with making mathematics a serious rival to computing.",
      "Wirzenius and Torvalds met as the two new Swedish-speaking computer science students in their year. Both left for compulsory military service after the first year and came back in 1990. That autumn they took a course in the C programming language and Unix. One of their texts, Andrew Tanenbaum’s book on operating systems, included the source code for Minix, a small Unix-like system he had developed for teaching. A student could read the program that assigned time on a processor or kept track of a file, alongside the author’s account of how it worked.",
      "In January 1991 Torvalds bought a PC equipped with an Intel 386 processor and four megabytes of memory. He ordered Minix for it. The disks took weeks to reach him, and he passed some of the time playing Prince of Persia. Once he had the machine switching between tasks, he found a use for the pair that had written A’s and B’s. One could send what he typed to a modem. The other could take the reply arriving over the telephone line and display it. He could now sit at home and read the university’s discussion groups. When he wanted to keep something he had read, his own program needed a way to save a file to disk. Meeting that modest need brought him much closer to writing an operating system."
    ],
    "sources": [
      {
        "title": "Computer History Museum, Linus Torvalds in conversation with Grady Booch",
        "url": "https://archive.computerhistory.org/resources/access/text/2012/10/102658325-05-01-acc.pdf"
      },
      {
        "title": "Marjorie Richardson, interview with Linus Torvalds for Linux Journal",
        "url": "https://www.linuxjournal.com/article/3655"
      },
      {
        "title": "Glyn Moody, Torvalds recalls the creation of Linux, Ars Technica",
        "url": "https://arstechnica.com/information-technology/2015/08/how-linux-was-born-as-told-by-linus-torvalds-himself/"
      },
      {
        "title": "Lars Wirzenius, “The early days of Linux,” LWN",
        "url": "https://lwn.net/Articles/928581/"
      },
      {
        "title": "Peter H. Salus, “Linux at 25,” USENIX",
        "url": "https://www.usenix.org/system/files/login/articles/login_summer16_12_salus.pdf"
      }
    ]
  },
  {
    "heading": "A question for the Minix readers",
    "paragraphs": [
      "In July, Torvalds asked readers of the Minix discussion group where he could find the rules of POSIX, a standard that specified how programs could interact with a Unix-like system. He wanted a copy he could read on a computer. Existing programs would expect his kernel to respond in familiar ways when asked, for example, to open a file. In a postscript he also asked whether readers overseas could see a changing message on his university account. That comparatively minor question drew more replies, he recalled.",
      "On August 25 he told the group what he was building and asked what people liked or disliked about Minix. His post called the undertaking “just a hobby.” He reported getting Bash, a command shell, and GCC, the GNU C compiler, to run. He cautioned that his program depended heavily on features of the 386. He was asking other people what they wanted while still openly doubting that the software could ever work on a different kind of processor.",
      "Ari Lemmke, an administrator on Finland’s academic network, gave the work a directory on a server where anyone with a connection could fetch it. Torvalds had used Linux as a working name but thought putting his own name so visibly on a public project would come across badly. His proposed substitute was Freax. Lemmke named the directory Linux. On September 17, Torvalds made the source of version 0.01 available there and notified a few interested readers privately. The release notes said that the code had run on two machines. The keyboard layout was Finnish because it was the keyboard he owned.",
      "On October 5 he announced the availability of version 0.02 to the group at large. He named programs that already ran, thanked Earl Chew for a library he was using and asked others to get in touch if they had written utilities they were willing to share. He promised to preserve their copyright notices. He was looking for people who already knew one small part of the job well enough to bring their own work to it."
    ],
    "sources": [
      {
        "title": "Linus Torvalds, collected July, August and October 1991 Usenet messages",
        "url": "https://www.cs.cmu.edu/~awb/linux.history.html"
      },
      {
        "title": "Torvalds, release notes for Linux 0.01",
        "url": "https://www.kernel.org/pub/linux/kernel/Historic/old-versions/RELNOTES-0.01"
      },
      {
        "title": "Glyn Moody, Torvalds recalls the creation of Linux, Ars Technica",
        "url": "https://arstechnica.com/information-technology/2015/08/how-linux-was-born-as-told-by-linus-torvalds-himself/"
      },
      {
        "title": "Lars Wirzenius, “The early days of Linux,” LWN",
        "url": "https://lwn.net/Articles/928581/"
      },
      {
        "title": "Torvalds, on dating the first source release",
        "url": "https://lkml.iu.edu/hypermail/linux/kernel/2109.2/03485.html"
      }
    ]
  },
  {
    "heading": "What people could do with a copy",
    "paragraphs": [
      "A kernel decides which programs get time on the processor, manages memory and gives software access to devices. A person sitting at a keyboard also needs programs with which to do things. Richard Stallman’s GNU project had already developed many of these, including the compiler and shell Torvalds used. Tanenbaum’s Minix gave him an environment in which to build his first kernel, but Torvalds wrote the kernel independently of the Minix code. Linux names that kernel. GNU/Linux describes a working system that combines it with the GNU software.",
      "The first contributions ranged from small pieces of programming to the equipment that let someone on another continent take part. In the spring Wirzenius had written a routine that formatted different kinds of values into text, saving his friend from having to write separate routines for each. At MIT, Theodore Ts’o began following the work in September. To download files from Finland he had to share a narrow transatlantic connection. He put a copy on the workstation on his desk and made it available to others. A programmer in North America could now fetch the same files from Massachusetts.",
      "Torvalds’s first license allowed people to share the kernel provided they kept the copyright notices, made the full source available and charged no fee at all. Even someone who mailed a disk could not recover the handling cost. The GNU General Public License took a different approach. A distributor could charge for a copy. Recipients kept the right to study, change and pass on the software, and anyone distributing a modified version had to respect those rights in turn.",
      "Early contributors asked Torvalds to adopt the GNU terms. In the notes for version 0.12 in January 1992, he agreed and invited anyone whose code was already in the kernel to raise an objection. He set February 1 as the effective date. By adopting version 2 of the GNU license, he gave the people who copied the kernel rights that would follow it beyond the next release, even when money changed hands. The program that had begun on his own PC already contained work whose authors he had to consult."
    ],
    "sources": [
      {
        "title": "Torvalds, release notes for Linux 0.01",
        "url": "https://www.kernel.org/pub/linux/kernel/Historic/old-versions/RELNOTES-0.01"
      },
      {
        "title": "Torvalds, release notes for Linux 0.12 and the license change",
        "url": "https://www.kernel.org/pub/linux/kernel/Historic/old-versions/RELNOTES-0.12"
      },
      {
        "title": "Lars Wirzenius, “The early days of Linux,” LWN",
        "url": "https://lwn.net/Articles/928581/"
      },
      {
        "title": "Steven J. Vaughan-Nichols, interviews with Theodore Ts’o and other early contributors, The Register",
        "url": "https://www.theregister.com/software/2026/02/18/linus-torvalds-and-friends-how-linux-evolved-from-solo-act/4702547"
      },
      {
        "title": "Randolph Bentson, “The Humble Beginnings of Linux,” Linux Journal",
        "url": "https://www.linuxjournal.com/article/41"
      },
      {
        "title": "GNU General Public License, version 2, text at the Linux Foundation’s SPDX project",
        "url": "https://spdx.org/licenses/GPL-2.0-only.html"
      },
      {
        "title": "The Linux Kernel Archives, Linux kernel licensing rules",
        "url": "https://www.kernel.org/doc/html/latest/process/license-rules.html"
      }
    ]
  },
  {
    "heading": "An Alpha for the apartment in Helsinki",
    "paragraphs": [
      "In May 1994, after a meeting of Digital Equipment Corporation users in New Orleans, Jon Hall took Linus Torvalds to dinner aboard the Natchez, a Mississippi riverboat. Hall had persuaded Digital to pay for Torvalds’s flight and hotel. He wanted to know whether Linux could run on Digital’s Alpha processor. Torvalds had already tried to get an Alpha in Helsinki. When Hall returned to work, he called people he knew at Digital and arranged for a machine to be sent to Torvalds’s apartment.",
      "The Alpha made a good test of how much of Linux belonged to the Intel PC on which Torvalds had written it. The two processors understood different instructions. The Alpha could also handle data in 64-bit units where the PC had used 32. Code that took the size of an address for granted could give a perfectly good result on Torvalds’s old machine and the wrong one on his new one. Making Linux run on both meant finding assumptions that had been invisible as long as every programmer was using much the same computer.",
      "There were two groups at work. Engineers at Digital already had a 32-bit version for the Alpha with working devices and network software. In Helsinki, Torvalds pursued a 64-bit version. By March 1995 his Alpha could run the tools that built its own kernel. For this step he drew on an existing Digital Unix compiler. Jim Paradis, who worked on the Digital effort, recalled that this gave his group the opening it needed to join the two projects. At the University of Arizona, David Mosberger-Tang contributed changes for a particular Alpha motherboard. In Ohio, Bob Manson produced a working library that other programs needed.",
      "Torvalds’s June 1996 announcement of Linux 2.0 listed Intel and Alpha as supported systems. The release also allowed more than one processor to share the work inside a computer, a contribution for which he later gave much of the credit to Alan Cox. There was a cost to the enthusiasm for powerful machines. As the team prepared a later release, Torvalds spent a week checking that Linux still worked well on small computers. Few of the main developers used them regularly enough to notice when their performance slipped."
    ],
    "sources": [
      {
        "title": "Jon Hall, his account of the New Orleans meeting and the Alpha loan",
        "url": "https://www.linuxjournal.com/article/4047"
      },
      {
        "title": "Jim Paradis, the Digital Alpha port and its contributors",
        "url": "https://www.linuxjournal.com/article/1178"
      },
      {
        "title": "Linus Torvalds, June 1996 announcement of Linux 2.0",
        "url": "https://groups.google.com/g/comp.os.linux.announce/c/yLMIRkrdJSI"
      },
      {
        "title": "Linux Journal, Torvalds on Alan Cox and multiprocessor support",
        "url": "https://www.linuxjournal.com/article/3103"
      }
    ]
  },
  {
    "heading": "A chip company in California",
    "paragraphs": [
      "In 1997 Torvalds, his wife Tove and their infant daughter moved from Finland to the San Francisco Bay Area. Their daughter had been born about ten weeks earlier. In an interview for the Computer History Museum, Torvalds remembered buying a car, discovering that the family needed two, and having headaches for the first few weeks. Between a new baby, a new country and his first job outside a university, he found it difficult afterward to say which adjustment had been the hardest.",
      "He went to work for Transmeta, a small company designing processors. Companies selling their own editions of Linux had an obvious use for his skills, but accepting a job at any one of them risked giving the other distributors reason to doubt his independence. Transmeta offered work that interested him in its own right. He obtained an agreement allowing him to develop Linux on company time while keeping that work distinct from the work Transmeta employed him to do.",
      "The difference between the two jobs was particularly visible during Transmeta’s early years. Torvalds could discuss a Linux change with strangers around the world. For several years the chip company would scarcely tell the public what it was making. When it unveiled its Crusoe processors in January 2000, he could finally explain the appeal. Software translated instructions written for familiar PC processors into operations that the new hardware could carry out. Transmeta hoped to run the software people already owned on machines that used less power.",
      "A simulation could tell the engineers that a program would run, Torvalds told journalist Doc Searls at the launch. The simulations were so slow that they gave the people using them little sense of how a real application would feel. Physical prototypes finally let the team try substantial programs at reasonable speed. For the public demonstration, Torvalds played the computer game Quake against one of the people who made it. Searls, who was there, recorded that the game developer beat him."
    ],
    "sources": [
      {
        "title": "Computer History Museum, Grady Booch’s oral history with Linus Torvalds",
        "url": "https://archive.computerhistory.org/resources/access/text/2012/10/102658325-05-01-acc.pdf"
      },
      {
        "title": "Metro Silicon Valley, a visit with the Torvalds family in 1997",
        "url": "https://www.metroactive.com/papers/metro/05.08.97/cover/linus-9719.html"
      },
      {
        "title": "Linux Journal, Torvalds interviewed while Transmeta’s product was secret",
        "url": "https://www.linuxjournal.com/article/3655"
      },
      {
        "title": "Doc Searls, reporting and interview from the January 2000 Crusoe launch",
        "url": "https://www.linuxjournal.com/article/5021"
      }
    ]
  },
  {
    "heading": "Linux becomes the day job",
    "paragraphs": [
      "By 2003 the time Torvalds spent on Linux had become awkward for him. A major kernel release was approaching. Transmeta was willing to let him concentrate on it, but drawing a chip engineer’s pay while spending whole days on the kernel troubled him. He proposed taking unpaid leave. In June the Open Source Development Labs, a nonprofit supported by several technology companies, announced that he would become its first fellow. The arrangement let him work full time on Linux without having to choose one distributor as his employer.",
      "The labs were based in Oregon. Torvalds started the job from his home in California, having made it a condition that he could stay there. He and Tove chose to move to Oregon the following year. Working away from the office had given the family a choice. Torvalds recalled that their children scarcely knew the other children in their California neighborhood. They went looking for a place where they wanted to bring them up.",
      "That summer, Torvalds described getting Linux 2.6 ready as a problem of bringing people’s work together. Big companies now supplied engineers and tested systems that few individual programmers could afford. A person with a desktop computer could try a change that made the machine respond more promptly. A team with many processors in a single server could find that the same release behaved quite differently under a heavy workload. Someone had to judge when the results warranted asking a much larger public to try it.",
      "Eleven test versions preceded the December 2003 release. Andrew Morton, who worked with Torvalds on the kernel, told users what to expect. Some large database workloads still performed poorly. Laptops and desktops presented an especially unruly collection of hardware to test. Torvalds had fixes under consideration that he judged too little tested to include. The public announcement left the unfinished work visible, giving people with those particular machines reason to report what happened next."
    ],
    "sources": [
      {
        "title": "OSDL and Transmeta, June 17, 2003 announcement of the fellowship",
        "url": "https://www.krsaborio.net/linux/research/2003/0617.htm"
      },
      {
        "title": "Computer History Museum, Torvalds on working from home and the move to Oregon",
        "url": "https://archive.computerhistory.org/resources/access/text/2012/10/102658325-05-01-acc.pdf"
      },
      {
        "title": "Computerworld, interview with Torvalds about testing Linux 2.6",
        "url": "https://www.computerworld.com/article/1724594/q-a-torvalds-gets-down-to-the-kernel.html"
      },
      {
        "title": "Computerworld, the December release and Morton’s assessment",
        "url": "https://www.computerworld.com/article/1323993/linux-2-6-kernel-released.html"
      }
    ]
  },
  {
    "heading": "Ten days to an alternative",
    "paragraphs": [
      "For years, a programmer could send Torvalds an email with proposed changes to Linux. As the number of contributors grew, a patch might pass through several hands before it reached him. What he needed to know when it arrived included who had worked on it, which earlier changes it depended on, and whether someone else had already sent part of it by a different route. A mail folder was a poor place to reconstruct that history. In 2002 he began using BitKeeper, a commercial tool whose developer, Larry McVoy, made it available to kernel contributors without charge under certain conditions.",
      "BitKeeper allowed groups to work separately and later combine their changes. Some programmers objected to depending on a proprietary tool to build a freely available kernel. In 2005 the arrangement for free use broke down. Torvalds put his kernel work aside to write a replacement called Git. Looking back twenty years later, he said he had begun to consider the problem in late 2004. The often repeated figure of ten days describes roughly how long it took him to get from writing the software to using it for kernel work.",
      "Git kept snapshots of a project and a record of how one snapshot descended from another. Two programmers could start from the same state, carry out different work on their own computers and later bring the results together. They could recover their common starting point. When their edits conflicted, a person still had to decide which change belonged in the combined version. On April 7, 2005, Git recorded an early snapshot of its own source. The new Linux kernel history begins on April 16 with a version already in development. Those two dates belong to different projects."
    ],
    "sources": [
      {
        "title": "IEEE Spectrum, Torvalds on the limits of managing patches and adopting BitKeeper",
        "url": "https://spectrum.ieee.org/linux-at-25-qa-with-linus-torvalds"
      },
      {
        "title": "Taylor Blau interviews Torvalds on Git’s twentieth anniversary",
        "url": "https://github.blog/open-source/git/git-turns-20-a-qa-with-linus-torvalds/"
      },
      {
        "title": "Git project, the first recorded Git revision",
        "url": "https://github.com/git/git/commit/e83c5163316f89bfbde7d9ab23ca2e25604af290"
      },
      {
        "title": "Linux kernel project, the April 16 starting point of its Git history",
        "url": "https://github.com/torvalds/linux/commit/1da177e4c3f41524e886b7f1b8a0c1fc7321cac2"
      },
      {
        "title": "Pro Git, snapshots and distributed project history",
        "url": "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F"
      }
    ]
  },
  {
    "heading": "The maintainer who read it in one sitting",
    "paragraphs": [
      "Junio C. Hamano got hold of the early Git source and read it in a single sitting. He remembered that it took about two hours. His employer used Linux, and Hamano knew something about comparing files and representing changes. He thought he might help shorten the interruption to kernel development. He started contributing to the tool Torvalds had written so Torvalds could get back to the work from which Hamano and his colleagues benefited.",
      "On July 26, 2005, Torvalds told the Git mailing list that Hamano was its new maintainer. Torvalds said he would now send his own proposed changes to Hamano for review. In December it was Hamano who announced Git 1.0 and thanked people for the patches they had sent, the comments they had offered and the time they had given. Among his own contributions were ways to recognize that someone had renamed or substantially rewritten a file and to follow the history of a line that had moved into another file.",
      "Years later, when asked what he valued about his work on Git, Hamano singled out something no computer could supply on its own. Contributors had taught one another to explain the changes they made. Git preserved those explanations alongside the work. A programmer returning to a decision years afterward could learn why another person had made it."
    ],
    "sources": [
      {
        "title": "Jeff King interviews Junio Hamano about the first Git release and his work",
        "url": "https://github.blog/open-source/git/celebrating-15-years-of-git-an-interview-with-git-maintainer-junio-hamano/"
      },
      {
        "title": "Linus Torvalds, July 26, 2005 announcement of the new maintainer",
        "url": "https://lwn.net/Articles/145123/"
      },
      {
        "title": "Junio C. Hamano, the December 21, 2005 Git 1.0 release announcement",
        "url": "https://lwn.net/Articles/165127/"
      }
    ]
  },
  {
    "heading": "A logbook for a diver",
    "paragraphs": [
      "By 2008 Torvalds lived in Oregon with his family. When he spoke with the Computer History Museum that year, he described a holiday habit that had little to do with a computer keyboard. He liked to scuba dive. Hawaii was a practical place for the family to go with children, and the trips gave him time in the water. After a dive he could bring home a record of where he had been and how deep he had gone. Reading that record on the computer of his choice turned out to be another matter.",
      "Dive computers could record a changing depth over the course of a dive. Different manufacturers had their own equipment and software. A diver who wanted to keep years of dives together, perhaps after replacing one instrument with another, had reason to want a record independent of the equipment. Torvalds found the logging software available for Linux unsatisfactory. In the autumn of 2011, during a lull in kernel work, he started writing a program of his own. Its name was Subsurface.",
      "Other divers had records of their own to bring to it. By 2012 the project could import data from numerous dive computers, draw a dive profile and print a logbook. The diver could record details the instrument could never know, including the name of a companion. Dirk Hohndel took over as maintainer that autumn. The software eventually let someone carrying two dive computers put both instruments’ readings onto the same profile. Different hardware, and people who used Linux, Windows or a Mac, could all contribute to the same project.",
      "Subsurface is a small but revealing part of Torvalds’s life as a programmer. He had a specific frustration and the ability to make a first version that did something about it. He could then hand it to someone whose interests and energy would carry it farther. He had already done this with Git. Of the three projects, the kernel was the one whose releases he chose to keep assembling himself."
    ],
    "sources": [
      {
        "title": "Computer History Museum, Torvalds on his family and diving",
        "url": "https://archive.computerhistory.org/resources/access/text/2012/10/102658325-05-01-acc.pdf"
      },
      {
        "title": "Subsurface, project history and dive log features",
        "url": "https://subsurface-divelog.org/"
      },
      {
        "title": "Dirk Hohndel, Subsurface 2.1 announcement, October 2012",
        "url": "https://lwn.net/Articles/521092/"
      }
    ]
  },
  {
    "heading": "The people between a programmer and a release",
    "paragraphs": [
      "At LinuxCon in Toronto in 2016, Hohndel reminded Torvalds of a line from the message he had sent as a student. In 1991 Torvalds had warned that his system was tied to the hardware he owned. A quarter of a century later he still regarded that as an accurate description of how he began. At the time, he explained, he thought another student might find an operating system interesting to study. In the audience in Toronto were people who made their living getting the kernel to work on machines he had never owned.",
      "Rafael Wysocki, a developer interviewed at the conference, had used Linux for ten years before sending his first change in 2005. He was teaching programming in Warsaw and felt he ought to practice what he was teaching. Dave Miller accepted the change. Wysocki went on to maintain the part of the kernel concerned with power management. By the twenty-fifth anniversary, companies whose products competed were employing developers to work on a common kernel. Their engineers had a practical reason to get improvements accepted upstream. A change that stays only in a company’s own copy has to be carried forward whenever the shared version changes.",
      "Responsibility for the kernel was distributed by subject. Someone who knew a particular device or filesystem could judge a proposed change in a way that no one person could do across the whole kernel. Maintainers reviewed and collected related changes. Some sent their work through another maintainer before it reached Torvalds. When a new development cycle opened, he considered requests to bring these sets of changes into his mainline version. The record kept the source of each change visible after the sets were combined.",
      "In that arrangement, substantial decisions get made long before Torvalds sees the result. A maintainer can ask for clearer reasoning, send work back for revision or decline it. A contributor who understands the machine may still need help explaining an idea to the people responsible for keeping it running. How the maintainer answers becomes part of what a newcomer learns about the project. In January 2018 the IEEE honored Torvalds for his leadership in the development and spread of Linux. Conference chair Saraju Mohanty and IEEE President James Jefferies presented the award in Las Vegas."
    ],
    "sources": [
      {
        "title": "Linux Foundation, Dirk Hohndel interviews Torvalds at the 2016 Toronto keynote",
        "url": "https://www.linux.com/news/linuxcon-containercon-north-america-videos/"
      },
      {
        "title": "Linux.com, interviews with kernel developers at the Toronto conference",
        "url": "https://www.linux.com/news/linux-kernel-developers-25-years-linux/"
      },
      {
        "title": "Linux kernel documentation, why maintainers ask contributors to work upstream",
        "url": "https://www.kernel.org/doc/html/latest/process/1.Intro.html"
      },
      {
        "title": "Linux kernel documentation, how maintainers prepare and review releases",
        "url": "https://docs.kernel.org/5.15/process/2.Process.html"
      },
      {
        "title": "University of North Texas, the January 2018 IEEE award presentation",
        "url": "https://engineering.unt.edu/news/unt-professor-chairs-ieee-icce-2018-receives-best-paper-award.html"
      }
    ]
  },
  {
    "heading": "The maintainer who walked away",
    "paragraphs": [
      "In October 2015 Sage Sharp explained publicly why they had stepped away from kernel development. Sharp had maintained the driver for USB 3.0 host controllers, software that helps a computer communicate with attached devices. They had transferred that responsibility in May 2014. They also moved from coordinating kernel internships to helping run the wider Outreachy program. Here was a contributor who knew what it took to get work accepted and had helped other people do it. Sharp wrote that they had come to dread sending even an ordinary bug report to the kernel lists.",
      "Sharp described a community that respected their technical ability while tolerating personal insults. They wanted vigorous technical criticism and had no objection to being told that a proposed change was wrong. They objected to the idea that humiliating a person in front of colleagues was an acceptable way to deliver that judgment. Their account identifies a cost that is hard to find in the history of any software release. A record of accepted changes can show a maintainer’s work up to the day they hand it over. It has no entry for an idea they later decide to keep to themselves.",
      "On September 16, 2018, Torvalds announced a testing release for Linux 4.19. In the same message he acknowledged that he had made personal attacks in email and that his behavior had hurt people and driven some away. He traced his reassessment to an uncomfortable exchange over the scheduling of a maintainers’ meeting. The New Yorker reported that its reporters had also put questions to him about his conduct before the announcement. He apologized and asked Greg Kroah-Hartman to finish the release while he took time away to work on how he dealt with people. Kroah-Hartman released Linux 4.19 on October 22. Torvalds returned to meet fellow maintainers in Edinburgh.",
      "The project adopted a code of conduct. Maintainers debated how it had been introduced and how it would apply to a community that did much of its work in public email. The committee responsible for the code subsequently published summaries of reports it received and what it did about them. Its account for April 2024 through March 2025 includes restrictions on two individuals’ participation. Those records establish that a complaints process was used and could have consequences. They cannot tell us how many people still chose to leave quietly or what it felt like to be a new contributor on a particular list. Sharp’s account remains important on its own terms."
    ],
    "sources": [
      {
        "title": "Sage Sharp, personal account of transferring kernel responsibilities",
        "url": "https://sage.thesharps.us/2015/10/05/closing-a-door/"
      },
      {
        "title": "Torvalds, September 2018 release announcement, apology and leave",
        "url": "https://lwn.net/Articles/764901/"
      },
      {
        "title": "Linux 4.19, release commit by Greg Kroah-Hartman on October 22, 2018",
        "url": "https://github.com/torvalds/linux/commit/84df9525b0c27f3ebc2ebb1864fa62a97fdedb7d"
      },
      {
        "title": "LWN, reporting from the Edinburgh maintainers’ meeting",
        "url": "https://lwn.net/Articles/769117/"
      },
      {
        "title": "Kernel Code of Conduct Committee, reports and recorded actions",
        "url": "https://www.kernel.org/code-of-conduct.html"
      },
      {
        "title": "The New Yorker, contemporaneous reporting on Torvalds’s leave",
        "url": "https://www.newyorker.com/science/elements/after-years-of-abusive-e-mails-the-creator-of-linux-steps-aside"
      }
    ]
  },
  {
    "heading": "Thirty-nine seconds on Mars",
    "paragraphs": [
      "On April 19, 2021, the Perseverance rover photographed a small helicopter lifting off the surface of Mars. Ingenuity rose about three meters, hovered and landed. NASA put the duration of its first flight at 39.1 seconds. It was the first time an aircraft had made a powered, controlled flight on another planet. Among the pieces of software aboard it was a descendant of the kernel Torvalds had once been able to run on a single type of personal computer.",
      "Tim Canham, the helicopter’s flight software and operations lead, explained the choice. The team could obtain a small, powerful processor of the kind developed for mobile devices and use Linux on it. Jet Propulsion Laboratory engineers had also developed a separate framework, F Prime, that allowed them to reuse components of flight software across missions. Canham had begun designing that framework years before Ingenuity flew. His team and the helicopter’s designers were responsible for making the aircraft work on Mars. Linux supplied an operating system they could already inspect and adapt.",
      "The choice had a consequence for the people doing the engineering. They could spend their effort on the problems specific to a helicopter flying in thin Martian air, with software to build on that had already run on Earth. Preparing a machine to fly on Mars still took years of design and testing. Ingenuity’s final flight took place in January 2024, its seventy-second. For a biography of Torvalds, the telling detail is how little he needed to know about helicopters for the team to make use of his work. They could take Linux somewhere he had never proposed sending it."
    ],
    "sources": [
      {
        "title": "NASA, Ingenuity mission, first flight and completion",
        "url": "https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/"
      },
      {
        "title": "NASA, complete Ingenuity flight log",
        "url": "https://science.nasa.gov/wp-content/uploads/2024/06/ingenuity-helicopter-flight-log.pdf"
      },
      {
        "title": "Tim Canham, presentation on the helicopter’s operating system",
        "url": "https://hosted-files.sched.co/osselc21/b3/1.%20Timothy%20Canham.pdf"
      },
      {
        "title": "NASA and JPL, Canham and the F Prime flight software team",
        "url": "https://www.nasa.gov/missions/meet-the-open-source-software-powering-nasas-ingenuity-mars-helicopter/"
      },
      {
        "title": "Tim Canham discusses the team’s choice of Linux",
        "url": "https://www.jupiterbroadcasting.com/show/linux-unplugged/396/"
      }
    ]
  },
  {
    "heading": "What Torvalds is working on in November 2026",
    "paragraphs": [
      "As of November 28, 2026, Torvalds is a fellow of the Linux Foundation and maintains the mainline Linux kernel. His announcement the previous Sunday, November 22, marked the fourth release candidate for Linux 7.4. He described many small fixes, about half of them in the drivers that connect the operating system to hardware. A release candidate gives people an identifiable version to run and check while the maintainers prepare a final release. Someone who downloads it and discovers that a familiar piece of equipment has stopped working can tell the developers exactly which version showed the problem.",
      "The previous completed cycle gives a sense of the people whose decisions flow into that one announcement. Jonathan Corbet, a kernel developer and editor of LWN, counted contributions from 3,021 developers in Linux 7.3, which Torvalds released on October 18. Corbet counted 18,765 changes apart from the commits that merged bodies of work together. Of the contributors he identified, 807 were appearing for the first time. Those figures describe one release. They capture neither all the people who tested it nor all the discussion required before an author’s change was accepted.",
      "The kernel project also has a published plan for a time when its lead maintainer might no longer be available. It sets out who should convene a discussion, includes other maintainers and the Linux Foundation’s Technical Advisory Board, and calls for the wider community to hear the next steps within two weeks. The plan itself cites the 4.19 release as evidence that someone else can do the work. It leaves the eventual choice of leadership to the people who will have to keep the project going. In the meantime, one way to find Torvalds at work is still to look for a short note on a Sunday about what changed in the kernel."
    ],
    "sources": [
      {
        "title": "The Linux Foundation, fellows and leadership",
        "url": "https://www.linuxfoundation.org/about/leadership"
      },
      {
        "title": "Torvalds, November 22 email announcing Linux 7.4-rc4",
        "url": "https://lore-kernel.gnuweeb.org/lkml/CAHk-%3DwhoWAg2v66srqX2aSiRC_enSyxv96pkcSpR1WtVnX5DXg%40mail.gmail.com/T/"
      },
      {
        "title": "Signed release tag and dated commit for Linux 7.4-rc4",
        "url": "https://kernel.googlesource.com/pub/scm/linux/kernel/git/next/linux-next/%2B/refs/tags/v7.4-rc4"
      },
      {
        "title": "Jonathan Corbet, measured development statistics for Linux 7.3",
        "url": "https://lwn.net/Articles/1100241/"
      },
      {
        "title": "Linux kernel project, mainline continuity plan",
        "url": "https://docs.kernel.org/process/conclave.html"
      }
    ]
  },
  {
    "heading": "Why RACH recognizes Linus Torvalds",
    "paragraphs": [
      "RACH recognizes Linus Torvalds for starting the Linux kernel, creating Git and giving other programmers practical ways to develop software together. In Helsinki he could see for himself whether his program worked on the machine in front of him. Once strangers began to adapt it, he had to take seriously what happened on machines he had never seen. A central achievement of his career has been finding ways for those strangers to bring their changes back into a common version.",
      "That achievement belongs in the same account as the choices of other maintainers. Junio Hamano took responsibility for Git. Kroah-Hartman finished a kernel release when Torvalds stepped away. Sharp described why a technically skilled maintainer might choose to spend their time elsewhere. Each made a decision that Torvalds could not make on their behalf. The Linux his name identifies today is the result of all those decisions, including the ones that required him to change."
    ],
    "sources": [
      {
        "title": "The Linux Foundation, Torvalds’s work on Linux and Git",
        "url": "https://www.linuxfoundation.org/about/leadership"
      },
      {
        "title": "The Linux kernel project on distributed maintainership",
        "url": "https://docs.kernel.org/process/conclave.html"
      },
      {
        "title": "Sage Sharp’s account of leaving kernel development",
        "url": "https://sage.thesharps.us/2015/10/05/closing-a-door/"
      }
    ]
  }
];
