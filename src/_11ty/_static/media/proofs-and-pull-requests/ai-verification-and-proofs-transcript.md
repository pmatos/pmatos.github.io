# AI, Verification and Proofs

Proofs and Pull Requests

A conversation with Jesse Alama and Lucas Cordeiro, moderated by Paulo Matos.

9 December 2026

*Edited for clarity. Repetitions and some interjections have been omitted. Times refer to the video, including its opening titles.*

## 00:00:12  Introductions

**Paulo Matos**  [00:00:12]

First of all, thank you very much for coming. I want to start just with a brief round of introductions. Mine is going to be very brief. I am currently a compiler engineer at Igalia. I've been extremely interested in agentic AI, agentic coding, what you can do with these tools, not just for software engineering but also software verification and even personal uses of AI.

**Paulo Matos**  [00:00:42]

The amount of things that you can do with them! That's why I'm interested in talking to you, because you guys are the real experts. If you can introduce yourselves, maybe we can start with Lucas. Go ahead.

**Lucas Cordeiro**  [00:00:57]

Yeah, good. I'm a professor of computer science at the University of Manchester. I lead the Systems and Software Security research group here, and I'm also the Director of Business Engagement and Innovation. My research here lies in the field of program analysis, program synthesis, software testing, security. I'm also involved in a few research projects related to automated reasoning and software verification.

**Lucas Cordeiro**  [00:01:31]

I'm also the leading developer of the ESBMC tool, which is a software verifier that can handle some industrial programming languages, connected to SMT solvers. Now, recently, connected to Lean as well. So that's about me.

**Paulo Matos**  [00:01:48]

Thank you, Lucas. What about you, Jesse?

**Jesse Alama**  [00:01:51]

I'm Jesse. I was originally a compiler engineer at Igalia. There's been some reorganization internally there, and now I work on things that are more closely related to web languages. Things like TypeScript, JavaScript, WebAssembly to some extent. There's some other things out there in the ecosystem, like source maps, which is related to a lot of tooling in the web languages space.

**Jesse Alama**  [00:02:21]

I also have been using Lean for quite a long time. I help out with the Mathlib project. I help out with the CSLib, a computer science library project. For the last few years I've been organizing a Lean conference, a one-day conference hosted usually in Berlin, in Germany. The upcoming edition will be February 25th, 2027. It's an exciting time for Lean and for software engineering. It's really a Wild West frontier mentality.

## 00:03:03  When AI became an engineering tool

**Paulo Matos**  [00:03:03]

Thank you. This leads us very well into where I would like to start. There are two things. One happened recently, which was the fourth anniversary of the ChatGPT announcement. If you remember, ChatGPT was announced November 30th, 2022. I remember I started using it a couple of weeks later. For some reason I didn't pick it up straight away.

**Paulo Matos**  [00:03:35]

I think mid-December I started using it. I remember being at a family Christmas dinner and talking about this amazing thing that you could talk to and it would reply almost as if it was a human. It was great. And here we are four years later.

**Paulo Matos**  [00:03:51]

The other thing that is going to be an anniversary is, I think a lot of people, a big percentage of developers, had a large revelation last Christmas season. A lot of people point to the release of Opus, if I'm not mistaken it was Opus 4.5, just before or around the Christmas season last year. For a lot of people it was the moment where AI went from “It can't do any coding, it makes a lot of mistakes” to “Okay, this is getting serious now.”

**Paulo Matos**  [00:04:34]

We're coming up to this anniversary and I just wanted to ask you, over this past year of 2026, you probably already experimented with it before, but this year was the year where companies and even people who have never done any coding started using it for all sorts of things. How did work change, both for you, Lucas, in academia and teaching, but also Jesse, doing formal verification? Jesse, what's your take on this? How did things change? What is most exciting for you at the moment?

**Jesse Alama**  [00:05:23]

I can talk about things a little bit on the Lean side. On the software engineering side, I think my story is perhaps a bit similar to yours. I remember the ChatGPT announcement, but also similar to you, I didn't immediately pick it up. I remember some internal chats at Igalia around that time. People were really excited and somehow I didn't really get excited.

**Jesse Alama**  [00:05:53]

I didn't try it. I didn't log in. I didn't sign up for an account. Not because of any skepticism, but more like, this was the first time people were doing these things. It sounds like a game. Everyone's so excited. It's like a new video game to play or a new chatbot. Initially I didn't consider it as a tool for engineering. It was more like a funny website, like a meme website or something like that. Looking back in hindsight, that's perhaps a bit embarrassing, but I've grown up.

**Jesse Alama**  [00:06:27]

I think people have been using these tools to different degrees for some time now. Looking back at some of the people who were very early in the AI space, people were getting some traction out of ChatGPT 3.5 right away. I remember listening to a talk by, I think, Steve Yegge, one of the guys who's in this space. He said, “I was amazed to see that I could generate Emacs Lisp using ChatGPT 3.5.”

**Jesse Alama**  [00:07:02]

We look back at these tools and they're very primitive, looking at them today. But even then I think we could see there's a little bit of something different going on. There's probably a reason why they announced GPT-3.5 but not 3.4 and not 3.3, right? There's something special going on there.

## 00:07:23  Lean and the Mathlib review queue

**Jesse Alama**  [00:07:23]

Looking at the Lean space, especially in the Mathlib Initiative, the Mathlib project, last year was around this time when the commit rate went vertical, or nearly vertical. Before that time there were a number of people who were using AI tools to help with writing Lean and doing traditional mathematics stuff. But as you say, the tools weren't necessarily the best. They required quite a lot of hand-holding. You needed to be a very patient, very dedicated user to get high-quality output out of these things.

**Jesse Alama**  [00:08:11]

But then as the models got better and better, straightforward users, people who are not necessarily trained in these AI tools, could get very high-quality results starting around this time last year. The Mathlib folks were under pressure. They have an immense number of PRs to review. The Mathlib project is a bit unusual. That's all just human mathematicians, and very good mathematicians. They just don't have all that much time. They're obviously teaching or they have other things going on.

**Jesse Alama**  [00:08:54]

At the same time other folks could see what was coming. There was some philanthropic organization, Renaissance Philanthropy, that started funding Mathlib contributors and Mathlib reviewers because they could see that Mathlib is very important. It's important that it grows, but we just cannot manage the flood of incoming stuff.

**Jesse Alama**  [00:09:19]

And not to say that it's all junk. It's good stuff, but we just can't review it, right? I think we talk a lot about spam and junk and stuff like that, and that's obviously true, but there's also a flood of great stuff. You hinted at some of these landmark achievements that are going on daily or weekly at this point, but that's been going on for a little while now. On a smaller scale, right? Maybe not landmark results, but lots of really great progress going on, and it's just too much.

**Jesse Alama**  [00:09:54]

I can see that some players have stepped up in this space and put money on the table to try to pay for people to review and keep up the high quality standards. It's an amazing time. It was really about a year ago that things really blew up also on the Lean side.

**Paulo Matos**  [00:10:13]

That's amazing. There's so many cool things happening on a daily basis. I log in and something else changed. When I prepared the agenda for this talk, I was going to mention, of course, the huge breakthrough of having, I think, this Anthropic mathematician, Levent Alpöge, I hope I say his name correctly, proving the Riemann hypothesis. I thought, well, that's going to be the big thing.

**Paulo Matos**  [00:10:41]

Yesterday I noticed that he put out a couple of more proofs for huge problems in number theory, like the abc conjecture and a couple of others. It's impossible to prepare an agenda for something related to AI or Lean these days that's going to be actually up to date by the time you need to use it. That's incredible.

**Paulo Matos**  [00:11:04]

One of the things since the early beginnings of ChatGPT was the impact this might have on education. Not just broader education in terms of university and maybe high schools, and of course other levels, but also the way we can help our children get better and improve and learn. I'm very curious to see what Lucas has to say about this with regard to how his work changed, but also if you can already see a change in how you teach and how the students learn. Because I bet the students are using these tools all the time, right?

## 00:11:52  Repairing programs with a verifier

**Lucas Cordeiro**  [00:11:52]

Maybe I can start in that field looking from the research perspective. As you said, that was November 2022. I remember that I had a research collaboration with TII, the Technology Innovation Institute in Abu Dhabi. They were also developing a language model. With that launch of ChatGPT in 2022, we started looking at the integration of formal verification with LLMs.

**Lucas Cordeiro**  [00:12:29]

The first piece of research we did was about program repair. There's a paper with the title “Self-Healing Software” that we put on arXiv in May 2023. The paper has already more than 200 citations. We started looking at how we can get a broken program and then ask it to produce a patch, and then let's verify that patch.

**Lucas Cordeiro**  [00:13:00]

I remember the outcome was quite bad because most of the patches that ChatGPT used to produce couldn't compile. But then you used to get feedback from the verifier. As you know, it's connected to Clang, and when it doesn't compile you get the warnings. All those messages used to help ChatGPT fix the program in a loop, right? Then we could check and also pass compilation.

**Lucas Cordeiro**  [00:13:31]

The next step, now let's do the verification. We did a very simple experiment to verify the program, for example with a few unwindings of the loops. I remember that we put one or two unwinds only, and then 67% of the programs could fail, for example, for out-of-bounds. I remember that we put some graphs to say, what are the most common mistakes that ChatGPT used to make for C programs? Out-of-bounds, arithmetic overflow, memory leaks. It was horrible.

**Lucas Cordeiro**  [00:14:11]

That was the start in terms of research. From that point our group started working quite a lot at the intersection of LLMs and formal verification, on both sides. For example, also using LLMs to help scalability in formal verification, to produce invariants. Always with that goal that you never trust what comes from the LLM, right? Always use the verifier to check and then give feedback.

**Lucas Cordeiro**  [00:14:42]

We started exploring many ideas at that intersection. The research went quite well in that field. We managed to get some good papers out in the group. Even in terms of my citations, before LLMs it used to be like 300 citations per year, 400. Now I'm getting 1,600 because of those papers on LLMs and formal methods.

## 00:15:08  What counts as coursework now?

**Lucas Cordeiro**  [00:15:08]

For teaching, that has changed quite a lot. In the past, at least here in Manchester, we used to have a balance with the coursework, where the students could do the work at home and then submit, and then you mark, and the exam. It varies, for example 50/50, 60/40. It was a balance between the exam and also the coursework that the students used to do.

**Lucas Cordeiro**  [00:15:38]

Nowadays it's changing, right? It's 80% exam and 20% coursework because we know that everyone is using LLMs. They're getting better. They're getting better, as you have seen, not only in our daily work for software engineering, but also to solve the coursework that you give to students. So we put 80% for the exam, 20% for coursework.

**Lucas Cordeiro**  [00:16:07]

Sometimes we put some recommendations. “Look, you have to try to do it by yourself for your learning.” But it's difficult, right? Things are changing quite a lot. We try to find ways that they can use the LLMs in a way that can help them to learn as well. We give guidelines on how they can use the LLMs and so on. It's a phase that's changing the way that you teach, for sure, I would say.

**Paulo Matos**  [00:16:44]

Okay, so this 80/20, that means this 20% where they have to do…

**Lucas Cordeiro**  [00:16:51]

Yeah, coursework.

**Paulo Matos**  [00:16:51]

Coursework is basically, if they get home and fire up ChatGPT and get it done, they get at least those 20% almost for free, right? Or do you have a face-to-face meeting where the student tries to explain what happened in those 20%?

**Lucas Cordeiro**  [00:17:08]

Yeah, that's the point. That's the point that we even discussed. In the past especially, I don't know for you guys, but for me in Brazil, the cohort is quite small. Our cohorts for engineering, computer science, like 40, 50, 60 students. There's a lot of those activities that you have face to face with the professor, and then do some seminar or some exam that's based on questions one-to-one. You have that contact.

**Lucas Cordeiro**  [00:17:38]

But then, for example, here in Manchester we have a cohort of 400, 500. During COVID I remember we had like 600, 700 students. In particular, when I started here in the MSc, it was a small cohort. I teach software security in the MSc, and when I started here I had like 30, 40 students. I used to do something like I used to do in Brazil, for example get some seminars for the students.

**Lucas Cordeiro**  [00:18:08]

“Here are the research papers. Work on that research paper. Prepare a presentation. Try to implement that approach and the experiments. Try to see whether we can advance what the authors have done, and then you present.” You present in front of the class, and then you ask questions, have that interaction. The students love that kind of activity. I've done this for four or five years, but then they increased the number of students and with a hundred it's impossible to do that.

**Lucas Cordeiro**  [00:18:40]

The type of activity that you do face to face is more in labs. You give the lab and then we can interact with the student and ask questions. They can have that conversation with the academics, including me as the professor of the course, but also teaching assistants. So yes, there is, but not that much because of the size of the cohort.

## 00:19:07  Can you turn mathematics into code?

**Paulo Matos**  [00:19:07]

Of course. That's very interesting. One of the things that I wanted to explore a little bit is going a little bit deeper into what I mentioned before, how AI is impacting mathematics through Lean. How Lean is blowing up. I saw tweets saying, “By 2030, Lean is going to be the new Python, where everyone is going to be writing Lean.”

**Paulo Matos**  [00:19:37]

It doesn't mean that everyone agrees with it, but these ideas are starting to materialize because you see Lean basically everywhere now. At least in my bubble, everything is Lean, formalized in Lean or proved in Lean. Everyone wants to get into this Lean idea.

**Paulo Matos**  [00:19:59]

It's quite mind-blowing because in one sense AI first attacked programming, pure coding. People who used to write beautiful, highly optimized code to do, I don't know, some numerical methods or develop an extremely complex customer relationship management system or whatever. There are very complex problems in coding that required minute details and a lot of attention to detail. Slowly you started to see the LLMs getting better and taking that space.

**Paulo Matos**  [00:20:44]

Because Lean almost reduces the problem of proving mathematics to coding, LLMs are really now good at proving new conjectures, right? If Lean didn't exist, if you had no way to reduce the problem of mathematics and provability of a theorem or conjecture into coding, if you didn't have this syntax and this whole system, then you wouldn't be able to attack it.

**Paulo Matos**  [00:21:22]

Sometimes I think about anything. If you have a problem that you want solved, if you are able to think of a system that reduces that problem to coding, you'll be able to attack it using LLMs. I don't know, maybe biology or some other complex problem of the sciences.

**Paulo Matos**  [00:21:44]

We're seeing now that you have these humongous problems that for decades nobody managed to solve and they're being solved in Lean. You have Mathlib, CSLib trying to formalize different areas. I've seen, from the outside of the community, videos of mathematicians mourning almost the death of mathematics as they know it and wondering, what is the future here?

**Paulo Matos**  [00:22:20]

I just wanted to have a feeling for where you stand, Jesse, in how you see these dynamics that are changing so fast. If you want to give a perspective of what's happening from inside the community. You started the Leaning In workshop two years ago and I assume that it's going to have more and more weight within the community. Where do you see this going forward and what is the goal here?

**Jesse Alama**  [00:22:58]

It's really crazy because for so long mathematicians have known about this formalization stuff. When I was doing my PhD, and I wrapped up in 2009, I was also doing things like theorem proving and proof assistants targeting mathematics. So not software verification, but mathematics. My audience was mathematicians.

**Jesse Alama**  [00:23:28]

It was interesting because at that time, yes, there were a few mathematicians who knew about these things. They knew about these weird logicians who are trying to model the world, including mathematics, and trying to prove things in mathematics, with some very limited success.

**Jesse Alama**  [00:23:47]

At that time there were things like the Kepler conjecture, which is about the optimum way of packing spheres, the way that you see oranges stacked in a grocery store. The mathematician Kepler essentially stated as a conjecture that this is the best way of taking spheres and optimally packing them in three-dimensional space. At the time that I was working on that, people were doing a formalization of that theorem. Thomas Hales was the mathematician's name, in a system called HOL Light, which still exists.

**Jesse Alama**  [00:24:24]

But this was regarded as a very unusual thing to do. Sure, there's maybe four or five mathematicians in the world who are formalizing their mathematics, but we don't really do that, right? Mathematics is just way too big. It's way too hard. It's kind of a bizarre proposition. You have to be a kind of crazy person to say things like “Let's formalize mathematics,” even though it's in principle possible.

**Jesse Alama**  [00:24:58]

But then things evolved. What's funny is that shortly after I moved on, I had a postdoc in Portugal and I remember learning about the announcement of Lean 1, v1, by Leo. It was very closely tied to some kind of mathematics research project going on at the time. I think Leo had a vision. His vision has been pretty consistent all these years, but it didn't get that much traction.

**Jesse Alama**  [00:25:28]

Then there was Lean v2, but the real thing was Lean v3. I think that was 2014, 2015, something like that, when he started to do things and that started to get more people on board. At that point you started to see more mainstream mathematicians. At least it's a small number, it's really small, but it's more than four or five. Just remember, think about COVID times, exponential growth. Just because you go from four or five to nine or ten, that actually is a big growth.

**Jesse Alama**  [00:26:05]

Then we started with Lean v4. I think that was in 2019, 2020, 2021, something like that. That's the current version of Lean, by the way. Then you started to see things like Mathlib get more and more serious and grow and get more and more attention.

**Jesse Alama**  [00:26:22]

Again, it takes a certain special kind of mathematician to be attracted to this. Not all mathematicians really like this kind of thing. It's very fussy. “Mathematics isn't programming. How dare you? This is a kind of offensive thing that you're doing here by programming mathematics.”

## 00:26:41  Who deserves the prize?

**Jesse Alama**  [00:26:41]

Then LLMs came into the picture and really scrambled things quite a bit. I think there are many interesting questions given that we see all these results just falling away every day or every week. One question is whether we still will have mathematics prizes.

**Jesse Alama**  [00:27:06]

Here's a bit of an unusual question. Does Levent deserve, like, the Wolf Prize for using Claude? Or name your prize. Mathematics has a number of very prestigious, incredible prizes. But do you get a prize for being an extremely talented user of Claude?

**Jesse Alama**  [00:27:39]

People are at different levels in their use of Claude and these other tools in general, and that's fine. As you can imagine, it requires a lot of dedication, a lot of time and resources to solve these problems, together with a certain skill of using Claude. I'm sure he has really incredible skills and loops and stuff like that. I'm sure he's an extremely advanced user of Claude, but that's usually not what we mean when we think, “Let's give this guy a Nobel Prize or the Wolf Prize,” or other kinds of prizes.

**Jesse Alama**  [00:28:14]

I wonder if that's part of the picture here. I think also Terence Tao has been part of this discussion as well. Terence Tao was very early in the whole AI meets mathematics, LLM and mathematics discussion. He was very early on promoting this and drawing attention to how things like ChatGPT can be useful in mathematics. “This is not a toy. We need to take this seriously. Here are some interesting results.”

**Jesse Alama**  [00:28:48]

You can still find some videos from Terence Tao from two or three years ago on YouTube where he's sitting at his desktop and doing a kind of formalization with ChatGPT or something like that. But then what's interesting is that he and other mathematicians in the last six months or year or so are singing a different song about this stuff.

**Jesse Alama**  [00:29:15]

Namely, wondering what's going on here. We've transformed mathematics from a scientific enterprise where we're trying to find out new things about the world into an engineering enterprise where we just build something and then walk away and move on to the next project.

**Paulo Matos**  [00:29:35]

Just a quick word here. I saw a video of Terence saying that this is basically the industrialization of mathematics, right? Where we're just turning these into factories.

**Jesse Alama**  [00:29:51]

That's right. I think it's a really deep question. In mathematics, on the one hand, we want to prove results. We want to get our definitions right, with the goal of proving a theorem or answering a question, which is a kind of result. But at the end of the day I think people are wondering, actually, I think that's not quite it.

**Jesse Alama**  [00:30:20]

I think the practice of mathematics is what it's about. The results matter, of course. We have questions. We want to answer these questions. But there's much more to it than that, right? We can't just say, “Well, the Riemann hypothesis is true. Next.” There has to be more to the picture than that. I think that's what some mathematicians are saying, and I agree.

**Jesse Alama**  [00:30:49]

I think programmers have been struggling with this for maybe a bit longer, because a lot of these major mathematical results understandably are a bit trickier than improving my TypeScript or something. Which is not to say that's trivial, but a lot of heavy mathematics is heavy for a reason, right? Programmers were the first ones to get cut by the knives, so to speak. But mathematicians are getting cut as well.

**Jesse Alama**  [00:31:25]

It's a really good question. Other parts of science, too, are presumably in scope. We see all these results from Anthropic and OpenAI about mathematics, but they're also doing stuff in other parts of science as well, like drug development and physics and stuff like that, and biology.

## 00:31:46  What a software verifier needs from Lean

**Paulo Matos**  [00:31:46]

Absolutely. I'm curious, Lucas. You've been working on ESBMC since, if I'm not mistaken, 2009 or something?

**Lucas Cordeiro**  [00:31:57]

2008. I think the first paper came in 2009.

**Paulo Matos**  [00:32:02]

For a long time you've been a proponent of bounded model checking for software verification. How do you see Lean coming into the picture? It's interesting, in a way, when you read the background of Lean from Leonardo. His idea of Lean was, if I'm not mistaken, actually to use it for software verification. It was an interesting turn of events when the first people that were really interested in Lean were mathematicians.

**Paulo Matos**  [00:32:38]

But Leonardo de Moura, coming from developing, I think, Yices and then Z3 and so on, comes from a software verification background, SMT and so on. How do you see Lean coming into the picture and what are you and your group doing in this regard?

**Lucas Cordeiro**  [00:32:58]

That's quite interesting, the question. I think the main aspect here when you work on software verification is we had two issues. One was usability, the other scalability. But with generative AI, the usability, we have improved it a lot. How people can use, for example, even interactive provers, all that explosion that generative AI has caused for people to use. It's much easier, right? And then scalability is the main issue.

**Lucas Cordeiro**  [00:33:36]

We're connected to SMT since the beginning, in 2008. We communicate with the SMT solvers via API or via SMT-LIB, in two different ways. But something that you suffer quite a lot is, okay, you've got the program and then we do all the analysis, create the equations, send to the solver, and then the solver gets stuck. You don't get any outcome from the solver.

**Lucas Cordeiro**  [00:34:04]

I saw one of the articles from Leonardo de Moura. That was one of the motivations why he created Lean, because he wants to develop it in such a way that you can, for example, deploy those tactics, do it in a way so that you don't get stuck with the SMT solver. Most of the research that I've done in that field is with respect to scalability for program verification.

**Lucas Cordeiro**  [00:34:36]

Solvers have all those theories of integer linear arithmetic, real arithmetic, bit vectors, theory of arrays and so on. To verify programs we need to reason at the bit level. If you try, for example, to use unbounded integers, reuse from the mathematical domain, you cannot capture how the program is going to run on a digital computer.

**Lucas Cordeiro**  [00:35:05]

I think the first point is to have a bit-precise verification engine that can capture the semantics of the digital computer. In that respect I know that recently Lean has integrated what they call Leanwuzla. They have an SMT solver as a back end to handle bit vectors. I have tried to play a bit with Leanwuzla, but they are not at the stage of the other state-of-the-art SMT solvers yet for bit vectors.

**Lucas Cordeiro**  [00:35:38]

Then comes the other part about the integers and reals from the mathematical domain. For some types of properties we can model and then use those theories. I think Jesse even has experience with TypeScript. But if you want to build a verifier that can handle those industrial programming languages, it needs to be bit-precise.

**Lucas Cordeiro**  [00:36:04]

For Lean, in this case, you have to create, for example, a memory model so you can tell how you can read and write data from and to the memory. There's a lot of work if you want to use Lean for mainstream software verification. Maybe Jesse can say a few words, but I'm not aware of a software verification engine that can reason accurately about bit precision as it's required for digital computers using Lean.

**Lucas Cordeiro**  [00:36:34]

I think there's still a lot of work to be done in order to create that memory model, so that you can reason precisely about the semantics of the computers. For mathematics, wonderful, right? You can see all the successes here. I think one of the reasons is because of generative AI. As Jesse even pointed out, people use Claude in a wise way together with Lean to do those proofs.

**Lucas Cordeiro**  [00:37:01]

But for software verification I think there's still work to be done. If you want to have Lean in the mainstream, I don't think that we are there yet. I think Jesse is more expert than me here in Lean and can tell some examples of software verification platforms that are built on top of Lean.

**Jesse Alama**  [00:37:23]

I think you're absolutely right, and I think this is a recognized weakness among the core Lean folks. I think they are trying to position Lean in this way, but they're not there yet. One of the biggest successes they had this year was finally having a model for floating-point numbers, for IEEE 64-bit floating-point numbers.

**Jesse Alama**  [00:37:49]

Up until, what was it, May or June, July of this year, the Float data type was just what's called opaque, which means it exists as a built-in type but there's nothing true about it. I mean, x = x is true about that and 2 + 2 = 4 is true about floats, but that's it. They finally opened that up.

**Jesse Alama**  [00:38:21]

I think you're going to see more and more pressure as more and more people try to build on Lean and try to build more serious things on top of Lean. There's going to be more pressure to expand that library and maybe catch up with some of the tools that are perhaps more well known in that space.

**Jesse Alama**  [00:38:42]

The Lean folks also tried to build up more and more of their verification stuff. I think there's a bit of a challenge because what we're talking about on the one hand is using Lean to do verification in Lean. That's one task. Then there's using Lean as a kind of trusted base, but you have to build a bridge to Lean first. That bridge might be a complicated bridge, maybe with question marks along the way.

**Jesse Alama**  [00:39:17]

I think that's the space that we're in today. We see these Rust things. We see, with your work, Lucas, more C things going on. I think it's an exciting time. I'm looking forward to seeing what the Lean folks do with improving their own verification story and then seeing what they can offer to the people who are building bridges to Lean.

**Jesse Alama**  [00:39:41]

The Lean folks obviously support that, but that's not their world. They want you to build a bridge. They're happy to stay within their little box of Lean, which is a big box. It's a nice box, but they know that's not the only box out there, right?

## 00:40:02  Who writes the specification?

**Paulo Matos**  [00:40:02]

That's really interesting. This brings me to an interesting question that I've been struggling with throughout this year, and I think we've privately discussed this. I have been experimenting, just for a little bit of context, with the ability of integrating ESBMC, in this case a software verifier, in the harness loop. In this case I was working with Claude, but it could be with Codex or OMP, whatever harness you use.

**Paulo Matos**  [00:40:39]

Of course ESBMC is very interesting because even if you don't specify any other properties, ESBMC will have built-in properties that will check things like integer overflow, out-of-bounds memory access and so on. But sometimes you want to specify functional properties of your function that you as the developer know about, and you want to make sure that they are correct.

**Paulo Matos**  [00:41:13]

There's an interesting shift now because as LLMs start developing a lot of the code, you start to lose that ability to know exactly which functional properties are true in this piece of code. One of the most complex problems that I've been struggling to think about the way forward on is, how can we generate these functional properties for a given piece of code?

**Paulo Matos**  [00:41:46]

An LLM generates thousands and thousands of lines of code and no functional properties. A human, because it generates so fast, cannot generate all of these functional properties one by one. First, they won't understand most of the code. If they're going to understand it, it's going to take a huge amount of time. It's going to counter the productivity that LLMs can bring.

**Paulo Matos**  [00:42:11]

I'm wondering if maybe we can start with Lucas. What is the research here? Is there any research? Are there any results or any ideas of how this can be moved forward?

**Lucas Cordeiro**  [00:42:22]

There is, yeah. I think I can mention the NASA project that's called FRET. I think that's quite a successful project. They go for the natural language requirements and then they formalize them in, for example, LTL, linear temporal logic.

**Lucas Cordeiro**  [00:42:44]

They have that framework. From the LTL, for example, even in ESBMC we can handle the LTL formulas. We convert the LTL formulas to Büchi automata, and then from the Büchi automata we translate to whatever. It can be C, Python, C++.

**Lucas Cordeiro**  [00:43:04]

I have also one PhD student working on that topic in my group. The main point comes down to the specification. Sometimes the specification is vague. You can use FRET to transform it, but it's vague. Then you give it to the verifier, so it finds a counterexample. Say, “The speed should be a reasonable value.” But what's reasonable here?

**Lucas Cordeiro**  [00:43:32]

When you couple that with the software verifier, we get counterexamples. Say, “Look, something goes wrong here.” This vague specification. I think a lot of effort needs to go into actually doing the shift left, so that you work on a precise specification. Now to know which language you can use for the specification to capture everything that you want, I think that's an open question.

**Lucas Cordeiro**  [00:44:03]

I would say that FRET from NASA is a good example, Paulo, that you can go from natural language to LTL. And then LTL, for example, even ESBMC handles LTL. But I think the main point is about the spec, the specification.

**Paulo Matos**  [00:44:19]

I think this definitely is a gap at the moment in deploying software verification at scale. What do you think about this, Jesse, if you have any insight to add here?

## 00:44:35  Tau Ceti and the cost of checking changes

**Jesse Alama**  [00:44:35]

I can tell you that on the Mathlib side and the CSLib side there are some amazing efforts going on with promoting AI-friendly workflows. One thing I can mention is the Tau Ceti program, or the project. That's a version of Mathlib where it's kind of “AI is welcome.”

**Jesse Alama**  [00:45:02]

Mathlib as such, they really strongly prefer that it's people in control there. Yes, possibly with some AI assistance, but it's very much a very slow, traditional human review process. That Tau Ceti program emerged to make an AI-friendly space. Of course people want to do that in this agentic age.

**Jesse Alama**  [00:45:24]

But I can tell you that their CI needs are very heavy, as you might imagine. They have hundreds or even thousands of PRs coming in per day. Building Mathlib is big, that's a huge effort. We have this giant mass, and if you change one line in the middle of this giant dependency tree, that might trigger a huge rebuild. Now take that and multiply it by thousands per day, and you have a tremendous pressure on these things.

**Jesse Alama**  [00:46:00]

I think cloud providers are very happy about this because they get paid. It requires us to be a bit tricky, a bit clever about dependency management and stuff like that. It's the same on the CSLib side. They're also ramping up some projects there for AI-friendly, vast amounts of build time.

**Jesse Alama**  [00:46:22]

I'm not sure if we have a good answer to this yet. There's a couple of aspects. There's the technical aspect that I've talked about, and then the human aspect, losing sense of what's even there in the library. What do we want to prove?

**Jesse Alama**  [00:46:40]

It's one thing to take a function and say, “I want to state a functional property here about that function, which I wrote, or my colleague wrote, and I know about it.” Then there's things like, “Add functional properties to everything that was added in this diff.” You don't even know what's in the diff, right? It's a kind of uncontrolled, or apparently uncontrolled, scenario. And all this is being checked at scale.

## 00:47:08  How can a bug survive a proof?

**Jesse Alama**  [00:47:08]

I don't know. It's a fascinating time. I wonder if we might actually start bumping into occasions where some critical bugs start seeping in and we kind of didn't even know about it. And it was all kind of proved correct. So where's the issue? Yeah, anyway.

**Paulo Matos**  [00:47:30]

Okay, you said something interesting. Critical bugs seeping in, but everything is proved correct. So how could this happen? How do we envisage this happening, for example?

**Jesse Alama**  [00:47:43]

Well, this is maybe a bit stupid and I'm sure an LLM would catch this. But just imagine that we had a spec that said something like, “The output is supposed to be double the input.” And then that gets interpreted as multiplying by three. And then we prove, “Oh yeah, that actually multiplies by three.”

**Jesse Alama**  [00:48:04]

So everything is kind of correct, but we didn't watch the translation from the spec to the code.

**Paulo Matos**  [00:48:13]

Okay, so we go back to what Lucas was saying. The specs say something, we make a mistake in the translation and then everything is proved correct according to the implementation, but not what we wanted.

**Jesse Alama**  [00:48:27]

Exactly right. Just to go back to this image, the strength of a chain is the weakest link, right? For all the program correctness stuff and verification stuff, there's usually a couple of layers of translation and steps that we take. Lean might, let's say that's bulletproof. Maybe that's even true. But if we map something to Lean and the mapping is 90% correct, then the whole thing is only 90% correct, right?

**Jesse Alama**  [00:49:05]

That's one of my biggest fears that comes out here, where we still have a world in which there are bugs, but they're harder to find and somehow they passed all the tests and something went wrong at a different place that we weren't expecting.

## 00:49:22  Lucas uses ESBMC to verify ESBMC

**Paulo Matos**  [00:49:22]

Lucas, do you want to add something to this?

**Lucas Cordeiro**  [00:49:25]

Yeah, I think that's the point. I can add something here because I started using LLM agents to write code for me like one year ago. I've been deploying agents, for example, for my daily work on ESBMC. I built many skills to help write code for me. For example, I use many for bug fixing. I have issues, and then I have agents to propose those patches.

**Lucas Cordeiro**  [00:50:05]

Again, under that principle, you never trust the patch, the code that the LLM wrote. Then you do things like, let's check reachability of that patch. We use ESBMC to verify ESBMC. We check that all those lines that the LLM has added in that patch are reachable.

**Lucas Cordeiro**  [00:50:29]

We also check for the safety properties, like buffer overflow, arithmetic overflow, blah blah blah. We check for cyclomatic complexity. You also do coverage analysis, run regression tests. We do many things as part of the CI. Once you have all those checks green, now let's look at the code and review what the LLM has done. But even so, as Jesse has pointed out, sometimes we miss some bugs.

**Lucas Cordeiro**  [00:51:12]

The agentic workflow now helps a lot. You can create those skills, even, for example, also use sanitizers. You imagine what you can do to improve the quality of the code, but even so sometimes one bug goes unnoticed. I think we're progressing, we're improving, trying to minimize the bugs that you ship. That's the way I now work on ESBMC.

**Lucas Cordeiro**  [00:51:42]

Something that I also experienced with the LLM, some traps as well. For example, get verifiers like ESBMC, nowadays I think Paulo is running ESBMC. There are many options, right?

**Paulo Matos**  [00:51:56]

Oh yeah.

**Lucas Cordeiro**  [00:52:00]

As I said, I use ESBMC to verify ESBMC, but then via an agentic approach. The LLM goes there and uses --no-unwinding-assertions. It means that it's going to do just a bounded check and it's not going to come up with a proof that the code is correct for any input.

**Lucas Cordeiro**  [00:52:21]

Sometimes some assumptions about the environment that they add are false. Let's say I have an assumption here and that assumption is false. Then I have an assert after that assumption. You get verification success, but because the assumption was wrong, right?

**Lucas Cordeiro**  [00:52:38]

I think Jesse also pointed this out. You still need the human to look at this, interact. It's not fully automated yet, right? You build the skills, try to automate this, but you still need the humans in the loop to check.

**Paulo Matos**  [00:52:52]

It makes sense. The power comes from having the knowledge of how to do things and using the tools, rather than using the tools without…

**Lucas Cordeiro**  [00:53:00]

Yeah. I think that was Jesse about the mathematicians, right? That they use Claude and Lean. The same way.

## 00:53:08  What will software engineers do in five years?

**Paulo Matos**  [00:53:08]

For the last ten minutes I want to go on a quick guess, let's say, of what is going to come. To remove any pressure from these guesses, I want to say something that I found interesting. A couple of months ago there was a release of a large amount of proofs, I think from OpenAI, where they proved the quasi-Riemann hypothesis.

**Paulo Matos**  [00:53:39]

Not long after, Lex Fridman had three guests on his podcast talking about AI and maths and so on. Terence Tao also was talking about the quasi-Riemann hypothesis proof and he said something like, well, the quasi-Riemann hypothesis was proved, but I do think that for the Riemann hypothesis we'll actually need some new maths and it might be until 2050 or something like that that it's going to take until we actually prove the full Riemann hypothesis.

**Paulo Matos**  [00:54:14]

A few weeks later, or a few days later even, suddenly the Riemann hypothesis was proved. Mind-blowing. It's impossible at this point to actually guess what's going to happen tomorrow, but let's have a go.

**Paulo Matos**  [00:54:29]

My question is, what is software engineering, what we do as a job, and I'm going to extend a little bit into education if Lucas can answer that, going to look like five years down the line? Let's say one year and five years down the line. What are the milestones? Lucas, do you want to start?

**Lucas Cordeiro**  [00:54:55]

I think the way that we're moving in software engineering, the engineers actually are going to work at the specification level. We're making a lot of progress to try to automate all these steps that go from the spec to the code and then check whether the code meets the specification.

**Lucas Cordeiro**  [00:55:19]

It's about the prediction that you're asking here. For me, I think the agents will write the how, how to implement that spec, and the verifiers in that case are going to check whether that code actually meets the spec. We know that overall program verification is undecidable. Even in the situation that you manage to decide, we still end up in an NP-complete problem.

**Lucas Cordeiro**  [00:56:00]

I think also in that field AI, LLMs, they're going to help a lot to improve the scalability of software verifiers that can be integrated as part of this workflow. My view is that in software engineering people will focus more on the spec level because then you have all the machinery to do the implementation, check whether the implementation meets the spec and so on. I think that's the way the field is moving.

## 00:56:27  How do you teach when everyone has an AI tutor?

**Paulo Matos**  [00:56:27]

Makes sense. Do you want to have a word before we go to Jesse on education? How do you think education is going to change in the next five years?

**Lucas Cordeiro**  [00:56:41]

Everyone is using LLMs, right? I think we have to work together with them. The students can use them in different ways to try to learn some concepts, do the proofreading of what they do, etc. I think we have to find ways that we can work together under the assumption that the students will use that technology, and how the technology can help them with the learning.

**Lucas Cordeiro**  [00:57:14]

That's the way we're moving. Right now it's a transformation. Talk to everyone in the field, people are still learning how to cope with this transformation. I don't think that I have an answer for you to that question, but the way that I work with my courses at the uni, I work on the assumption, okay, students are going to use this.

**Lucas Cordeiro**  [00:57:32]

If they're going to use it, how can you design, for example, some questions in my coursework so it's not going to be something easy, they ask the question, respond, but something that they have to reason about the output of the LLM? How can those things work together? That's the way that I try to lead my course. It's a transformation, so we are learning.

**Paulo Matos**  [00:57:56]

Okay, and you, Jesse? In terms of software engineering, maths, we can go into other fields, but your feeling also about education. If you want to go a little bit into maybe even education of our own children, how we can help them. How do you see things changing over the next few years?

**Jesse Alama**  [00:58:23]

Gosh, I think my guess is that we're going to be using these things more and more as research assistants, especially in middle school, high school, teenage years. I think we already start to see that to some extent. And then at the university level, undergraduate and graduate level.

**Jesse Alama**  [00:58:50]

What's interesting is that some people are fearing that there's a kind of, let's say it's called deskilling, the loss of skill, loss of cognitive skill or loss of reasoning ability, or loss of interest in trying to find out what's true. I think to some extent that's right, but I might expect a bit of a golden age going on in some sense.

**Jesse Alama**  [00:59:17]

I think a lot of the basic stuff is going to be understood, or at least more widely understood. A lot of what used to be really difficult things to get into, maybe students might want to step into these areas. They have understandable questions about certain things. They can just step into these areas, even at, let's say, teenage years. They can start to get interested in math stuff, science stuff in all different ways.

**Jesse Alama**  [00:59:49]

I think it's going to be very turbulent. You're going to have, on the one hand, probably many students who are perhaps getting higher grades than they deserve. That's always been true, right? Now it's really going to be true. The possibility of students getting their bachelor's degree or a master's degree even though they probably didn't really do much work for that.

**Jesse Alama**  [01:00:17]

There might be a first few years where that might happen and we probably have to change the rules, change what we mean by bachelor's degree, master's degree, even PhD and beyond. In this transition phase there might be turbulence. There might be scandals, there might be embarrassing things that happen.

**Jesse Alama**  [01:00:45]

At the same time I also think that there's a bit of a golden age coming here where a lot of new avenues of research and a lot of roads that were previously closed, or “That's too high of a climb. I'm not going to do that. I can't do that.” But now it's not like this anymore. It's more like this. [gestures a gentler slope]

**Jesse Alama**  [01:01:07]

As for software engineering, I don't know. I feel like to some extent we're already today living in a world where things have already transitioned. I feel really bad especially for people who are just getting started in software engineering. People who are really good at high school, they're 18, 19, 20 years old and they want to go into programming or something like that. Or they just finished their bachelor's degree, for instance. I think that's going to be tough.

**Jesse Alama**  [01:01:38]

I can understand that for people more in the middle and the senior level, like Lucas was saying, things like a specification might become more and more valuable. That level of thinking is going to be more and more important.

## 01:01:56  The human side of programming

**Paulo Matos**  [01:01:56]

I agree. I think I'm personally very excited about… I'm not involved in academia or teaching at university, but I'm also very excited, with teenage children, how I can use these tools to better help them to improve themselves, to learn and to sometimes even step into areas that alone they would probably feel like they wouldn't be capable, it would be too much.

**Paulo Matos**  [01:02:30]

When I think about LLMs for education, I always think, okay, everyone can have their own extremely patient tutor that will explain the same thing in a hundred different ways. Visually, in prose, as a poem, as a song, as a comic book, in crazy areas.

**Paulo Matos**  [01:02:52]

I have to say, for example, one of the things that really excited me reading at university was this comic book about logic. I think it was called Logicomix. I think that really motivated me to learn a little bit more about logic. If we have more of those available for all sorts of areas, and if children themselves can create these for things that they want to learn, it's just great.

**Paulo Matos**  [01:03:33]

With regard to software engineering, I do see that the lower levels of programming, the coding and the creation of tests and so on, are being eaten away and mostly have already been eaten away. We're left with the strategy, right? How to implement something, how to connect two components together.

**Paulo Matos**  [01:04:05]

In the end, it's my opinion that it's making software engineering more human. It's making you more collaborative, because now we have our components that we developed with LLMs and we need to chat with each other and come to an agreement on how we're going to turn these different components into a larger system that's going to benefit me and it's going to benefit you.

**Paulo Matos**  [01:04:29]

The problem I see is that we had traditionally a lot of people in programming that were almost like these lone wolves, that saw themselves as artisans of code, that would think through every single keyword, every single comma and semicolon and how the code looks and so on. I think those people are already having a realization that this part of coding is gone. And the part that's not gone, it will be gone soon.

**Paulo Matos**  [01:05:12]

What's left is a very human part. Like you said, Jesse, if you go into university thinking you're going to do this artisan thing of coding, and you're going to be living alone in your bedroom without talking to anyone and just pushing amazing code, one function per day, that's over.

**Paulo Matos**  [01:05:34]

But I am personally still very excited about the future, about software engineering and sciences in general and even more about education. Lucas, last words for today.

**Lucas Cordeiro**  [01:05:50]

Just to complement what you said about the specification, if you look at other fields, for example people from electrical or control engineering, those people use a lot of MATLAB. In some sense they work at the spec level, more on the mathematical representation. They use Simulink, the blocks that they connect, the components, etc. Click on the button and then produce the C code that is going to run on some hardware platform. In other fields that already happens. Then you have all the tool support for people to work on this.

**Lucas Cordeiro**  [01:06:25]

For the other part about education, as I mentioned, we want to make sure that these students understand the concepts, the theory, even if they use those LLMs. For example, what's happened here very recently with final year projects. They try to use the LLM to help them to work on the final year, but then they have a defense.

**Lucas Cordeiro**  [01:06:53]

They have a presentation that they have to give and present the work, and then we as academics have to ask questions to make sure that they understand what they have done. That creates a bit more work for us to make sure that we have that face-to-face interaction. We ask the right questions and then they can answer. Sometimes they get lost because they use an LLM and they don't know much what's happening.

**Lucas Cordeiro**  [01:07:22]

As I said, it's a transformation. I think everyone in the field of education is now learning how to cope with that technology.

**Paulo Matos**  [01:07:31]

Thank you. Jesse, last words?

**Jesse Alama**  [01:07:36]

I also want to echo that I feel that these tools enable a much more human side of programming. I mean, yes, I get that it destroys part of it, but it also opens up another part of it that was always there. It's just harder to get to. Only the most senior programmers could do work at the kind of level that we're doing now. I'm having a great time. It's a lot of fun and I wish and hope that other people can enjoy that as well.

**Paulo Matos**  [01:08:10]

Well, thank you very much. I think we have been now just past the hour. I really, really want to thank you for this time. I really, really enjoyed this chat and I hope to see you again soon. So bye-bye.

**Lucas Cordeiro**  [01:08:22]

Thank you. Thank you, Paulo.

**Paulo Matos**  [01:08:23]

Bye-bye, everyone.

**Lucas Cordeiro**  [01:08:24]

Bye-bye.

**Paulo Matos**  [01:08:25]

Ciao.
