# Building Products with AI Without Losing Craft

*On the difference between generating code and actually engineering software.*



**December 2026 · Engineering · 8–10 min read**

---

There is something interesting happening in software development. Writing code is becoming easier, but I am not convinced that building good software is becoming equally easy.



A developer can describe a feature, get a working implementation, generate tests, and even ask an AI assistant to explain the code it just produced. Things that once required looking through documentation, searching through repositories, and spending time on implementation can now happen in a few interactions.



That is a meaningful change. It has lowered the barrier between having an idea and seeing something working.



But I think it has also introduced a distinction that is becoming increasingly important: the difference between producing code and understanding the system being built.



A feature that works is not necessarily a feature that belongs in the product. Code that compiles is not necessarily code that can be maintained. And a solution that looks complete today may become an expensive problem when somebody has to change it six months later.



AI is changing how we write software. The question worth spending more time on is whether we are changing how we think about software engineering along with it.

## The cost of writing code has changed

For a long time, a significant part of software development involved translating an idea into code. Understanding a requirement, finding the right APIs, working through implementation details, handling edge cases, and debugging failures all took time.



AI assistants have changed the economics of that process.



A developer no longer needs to write every repetitive implementation from scratch. They can ask for a database model, a test suite, an API endpoint, a regular expression, or an explanation of an unfamiliar part of a codebase. They can explore multiple implementation approaches before deciding which one makes sense.



This is useful because not every engineering task deserves the same amount of human effort.



Writing another CRUD endpoint is not necessarily where a developer should spend most of their attention. Understanding how that endpoint interacts with authentication, transactions, existing data, and other services is often much more important.



The problem begins when the speed of implementation becomes the measure of engineering progress.



If producing a feature takes two hours instead of two days, that is a productivity improvement. But if the feature introduces unnecessary abstractions, ignores an edge case, or makes the existing system harder to change, the time saved during implementation may simply move into debugging and maintenance.



We have made the first part of the process faster. That does not automatically make the entire process better.

## When working code becomes the wrong definition of done

One of the easiest mistakes when working with AI is accepting the first implementation that appears to work.



Consider a relatively ordinary requirement: building a service that distributes incoming HTTP requests across multiple backend servers.



A basic implementation might rotate through available servers. It works. Requests are distributed. The endpoint returns responses.



But a real system has more questions.



What happens when a backend becomes unhealthy? What if a request takes longer than expected? Should the system retry failed requests? How many retries are safe? What happens when every backend is unavailable? How do we prevent a failing server from receiving more traffic?



The initial implementation solves the visible requirement. The engineering work begins when we consider everything around it.



An AI assistant can generate a plausible implementation for each of these problems. It can also generate a complicated architecture that looks convincing but introduces more moving parts than the system needs.



This is where engineering judgment matters.



A good developer does not simply ask whether an implementation works. They ask whether it is the right implementation for the problem, whether its behaviour is predictable, and whether somebody else can understand it later.



There is a difference between making something work and knowing why it works.



I think this distinction is becoming one of the most important skills in AI-assisted development.

## The hidden cost of generated complexity

Code generation is cheap enough that adding another abstraction can feel almost free.



Need another service layer? Generate it. Need a reusable utility? Generate it. Need a configuration system? Generate that too.



The result can be a codebase with more layers, more files, more dependencies, and more places to look when something breaks.



This is not necessarily because AI produces bad code. Often, the issue is that it produces a reasonable solution to a narrow request without having enough context about the long-term cost of that solution.



Software complexity is cumulative. One unnecessary abstraction may not matter much. Twenty of them can make an otherwise simple system difficult to understand.



There is also a distinction between code that is technically correct and code that fits the existing design.



A generated function might handle every possible condition, but the application may only need three of those conditions. A generic framework might make sense for a large platform, but become unnecessary overhead in a small service.



The ability to generate more code does not mean more code should exist.



This is why reviewing generated code should involve more than checking syntax and running tests. It should include asking whether the implementation introduces concepts that the product does not actually need.



Sometimes the best engineering decision is to delete what was generated.

## What the research actually tells us

The discussion around AI productivity is often reduced to a simple claim: developers using AI are faster.



There is evidence supporting productivity improvements, but the broader picture is more complicated.



Google Cloud's 2024 DORA research examined AI adoption across software development teams. It found positive associations with individual productivity, flow, job satisfaction, documentation quality, and code quality. However, it also identified a negative relationship with software delivery stability and throughput.



One particularly interesting observation was that improvements in development processes did not automatically translate into better delivery performance.



The report suggested that larger changes and insufficient attention to fundamentals such as small batch sizes and robust testing could help explain this gap.



That distinction matters. Producing more code in less time is not the same as delivering software more reliably.



A separate systematic literature review by Mohamed, Assi, and Guizani, published in 2025, examined 37 studies on the productivity impact of large language model assistants. It identified benefits such as faster code search, reduced repetitive work, and accelerated development. It also highlighted concerns around cognitive offloading, collaboration, and inconsistent effects on code quality.



Research on maintainability provides another useful perspective.



A 2026 study by Borg and colleagues, titled *Echoes of AI: Investigating the Downstream Effects of AI Assistants on Software Maintainability*, involved 151 participants, most of whom were professional developers.



The researchers examined whether code developed with AI assistance was harder for other developers to extend later. Their experiment found no significant difference in subsequent completion time or code quality between the AI-assisted and non-AI-assisted solutions.



Interestingly, the first phase of the study also observed a 30.7% median reduction in completion time when developers used AI assistance.



This is an important finding because it challenges the assumption that AI-generated code is automatically harder to maintain. The evidence does not support such a broad conclusion.



The more useful interpretation is that productivity and maintainability need to be evaluated separately. Faster implementation does not prove better software, but neither does AI assistance automatically mean worse software.



The quality of the engineering process still matters.

## The developer's role is shifting

If AI can handle more implementation work, what should developers spend their time doing?



I don't think the answer is simply writing better prompts.



Prompting is useful, but it is only one part of the workflow. The more important skill is understanding what needs to be built and being able to evaluate whether the result is correct.



A developer still needs to understand the system's boundaries, data flow, failure conditions, performance requirements, and security assumptions.



In some ways, this makes fundamentals more important rather than less important.



Consider debugging. If a developer cannot reason about how a request moves through an application, how state changes, or how a database transaction behaves, an AI-generated explanation may sound convincing without actually solving the problem.



The same applies to architecture. An assistant can suggest a message queue, caching layer, distributed lock, or additional service. But deciding whether any of those components are justified requires an understanding of the system and its constraints.



I see the developer's role moving towards a combination of design, implementation, verification, and integration.



The ability to type code quickly may become less distinctive. The ability to make good technical decisions will remain valuable.

## Treat generated code like a pull request

One practical way to preserve engineering quality is to change how we approach AI-generated implementations.



Instead of treating generated code as something we own immediately, treat it like a contribution from another developer.



You would not normally merge a pull request simply because the code compiles. You would inspect the changes, understand the reasoning, check how they interact with existing components, and verify the behaviour.



The same standard should apply to AI-generated code.



Before accepting an implementation, I think there are a few questions worth asking:



**Does it solve the actual requirement?**



A solution can satisfy the wording of a prompt while missing the underlying problem. The expected behaviour should be clear before implementation begins.



**Are the edge cases handled?**



Empty inputs, invalid states, network failures, concurrent requests, duplicate operations, and partial failures are often where real systems become difficult.



**Does it fit the existing architecture?**



A working implementation that introduces an unnecessary dependency or duplicates existing functionality is not necessarily a good contribution.



**Can I explain how it works?**



This is probably the most important question. If the developer responsible for the code cannot explain its execution path, assumptions, and failure behaviour, accepting it becomes difficult to justify.



**Have I tested what matters?**



Generated tests are useful, but tests should be evaluated against the actual requirements. A large test suite does not guarantee meaningful coverage.



The objective is not to distrust AI. It is to maintain the same engineering standards regardless of who or what produced the code.

## Specifications are becoming more valuable

There is another part of the workflow that deserves more attention: defining the problem before asking AI to solve it.



A vague requirement creates room for assumptions. AI makes those assumptions quickly, and sometimes the resulting implementation looks complete enough that nobody questions them.



A clear specification reduces that ambiguity.



For a feature, this does not need to be a lengthy document. It can be a simple description of:

- What the feature should do.
- What inputs it accepts and what outputs it produces.
- What conditions must always remain true.
- What should happen when something fails.
- What is explicitly outside the scope.
- How success will be verified.

This gives both the developer and the AI assistant a shared understanding of the task.



It also makes reviewing the result easier. Instead of judging whether the generated code looks reasonable, we can evaluate it against defined behaviour.



The interesting part is that better specifications also improve development without AI. Clear thinking was never exclusive to AI-assisted workflows.



AI simply makes the consequences of unclear thinking appear faster.

## Speed should not become the only engineering metric

It is tempting to measure the value of AI by how many lines of code it generates or how quickly a feature reaches a working state.



But software engineering has never been just about producing code.



A product also needs to be reliable, understandable, secure, adaptable, and useful to the people depending on it.



These qualities are difficult to measure through implementation speed alone.



A developer who spends an extra hour simplifying a design may save several hours for everyone who works on that system later. A developer who writes fewer tests but understands the important failure conditions may produce a more reliable result than someone who generates hundreds of superficial tests.



This is why I find the idea of engineering craftsmanship particularly relevant now.



Craft is not about writing every line by hand. It is not about avoiding new tools or proving that something can be done without assistance.



It is about caring about the result beyond the moment it starts working.



It is choosing a simpler design when a complicated one is unnecessary. It is understanding the trade-offs behind a technical decision. It is considering the developer who will maintain the system and the user who will depend on it.



AI can participate in all of these activities. It can explain trade-offs, suggest simpler implementations, identify potential failure cases, and help developers explore unfamiliar areas.



But the responsibility for deciding what belongs in the product still needs to be clear.

## Keeping the craft

I don't think software engineering is losing its value because AI can write code.



If anything, it is making the distinction between implementation and engineering harder to ignore.



For years, writing code was one of the most visible parts of building software. Now that part is becoming increasingly assisted. What remains important is everything that gives the code a reason to exist: understanding the problem, making decisions, managing complexity, and taking responsibility for the behaviour of the system.



There is no particular value in writing every line manually if a tool can do it accurately. There is also no value in generating an entire application if nobody understands how it behaves.



The goal should not be to compete with AI at writing code. It should be to use it without giving up the ability to reason about what we are building.



Perhaps the definition of a good developer will continue to change. But I think one thing should remain constant: the quality of the software matters more than the amount of code produced to create it.



AI can make the distance between an idea and an implementation much shorter.



The distance between an implementation and a well-engineered product is still something we have to work on.

---

### References and further reading

1. **DORA (2024).** *Accelerate State of DevOps Report 2024.* Research on AI adoption, software delivery performance, and organizational outcomes. [Read the report](https://dora.dev/research/2024/dora-report/).
2. **Mohamed, Assi & Guizani (2025).** *The Impact of LLM-Assistants on Software Developer Productivity: A Systematic Literature Review.* [Read the research](https://arxiv.org/abs/2507.03156).
3. **Borg et al. (2026).** *Echoes of AI: Investigating the Downstream Effects of AI Assistants on Software Maintainability.* Empirical study involving professional developers and the maintainability of AI-assisted code. [Read the study](https://link.springer.com/article/10.1007/s10664-026-10889-1).

*This essay presents an engineering perspective informed by published research. The cited studies have different methods and scopes, and their findings should not be treated as universal guarantees about AI-assisted development.*
