# Behavioral Patterns

Algorithms and the assignment of responsibilities between objects.

Contents: Chain of Responsibility · Command · Iterator · Mediator · Memento · Observer · State · Strategy · Template Method · Visitor

Four patterns connect senders and receivers of requests in different ways:
- **Chain of Responsibility** passes a request along a dynamic chain of potential receivers until one handles it.
- **Command** creates a one-way connection from sender to receiver and makes the request an object.
- **Mediator** removes direct connections; components talk through a central mediator.
- **Observer** lets receivers subscribe to and unsubscribe from receiving requests dynamically.

---

## Chain of Responsibility
- **Intent:** pass requests along a chain of handlers; each decides to process the request or pass it on.
- **Use when:** the kinds of requests and their order are not known beforehand; several handlers must run in a particular order; the set or order of handlers should change at runtime.
- **Implement:** declare a handler interface with a handle method (and a way to set the next handler); optionally a base handler holding the next link and forwarding by default; concrete handlers each decide whether to process and whether to pass on; client builds the chain (or receives it) and sends the request to the first handler.
- **Pros:** control the order; Single Responsibility; Open/Closed.
- **Cons:** some requests may go unhandled.
- **Related:** often used with Composite (leaf passes requests to parents). Handlers can be Commands. Similar to Decorator, but handlers can stop the flow while decorators cannot alter the flow.

## Command
- **Intent:** turn a request into a stand-alone object holding all information about it, so it can be passed, queued, logged and undone.
- **Use when:** you want to parameterize objects with operations (menu items, buttons); queue, schedule or run operations remotely; implement undo/redo.
- **Implement:** declare a command interface with a single execute method; concrete commands hold the receiver and parameters (set via constructor) and call the receiver; senders (invokers) hold a command and call execute instead of calling the receiver; the client creates receivers, commands and wires them.
- **Undo:** have commands save the state needed to reverse themselves (often with Memento) and push executed commands on a history stack.
- **Pros:** decouples invokers from receivers; Open/Closed; undo/redo; deferred execution; composite commands (macros).
- **Cons:** another layer between senders and receivers.
- **Related:** Visitor is a powerful Command that operates across many classes. Command and Strategy look alike, but Command converts any operation into an object to defer or queue it, while Strategy describes different ways of doing the same thing.

## Iterator
- **Intent:** traverse a collection's elements without exposing its representation (list, stack, tree).
- **Use when:** the collection has complex structure you want to hide; you want to reduce duplicated traversal code across the app; you need to traverse different or unknown structures uniformly.
- **Implement:** declare an iterator interface (fetch next, check has-more; optionally reset, current position); declare a collection interface with a method that returns an iterator; write concrete iterators holding their own traversal state, linked to the collection instance; the collection returns its iterator; clients use iterators instead of reaching into collections.
- **Pros:** Single Responsibility (traversal out of the collection); Open/Closed; parallel and pausable iteration because each iterator has its own state.
- **Cons:** overkill for simple collections; may be less efficient than direct access.
- **Related:** traverse Composite trees; use Factory Method to return compatible iterators; Memento can snapshot iteration state; Visitor plus Iterator can run operations over heterogeneous structures. Many languages already have built-in iteration; use that first.

## Mediator
- **Intent:** reduce chaotic dependencies between objects by forcing them to collaborate only through a mediator.
- **Use when:** classes are hard to change because they are tightly coupled to many others; a component cannot be reused because it depends on too many others; you are creating many subclasses just to reuse basic behavior in different contexts.
- **Implement:** identify tightly coupled components to make independent; declare a mediator interface (usually a single notify method); components hold a reference to the mediator and tell it about events rather than calling each other; the mediator implements the coordination, often holding references to all components.
- **Pros:** Single Responsibility (communication in one place); Open/Closed; less coupling; easier component reuse.
- **Cons:** the mediator can grow into a God Object.
- **Related:** Mediator and Observer often look alike; the difference is that Mediator eliminates mutual dependencies (can be implemented with Observer), while Observer sets up one-way dynamic connections. Facade is similar but one-directional and the subsystem is not aware of it.

## Memento
- **Intent:** save and restore an object's previous state without revealing implementation details.
- **Use when:** you need snapshots to restore earlier state (undo, rollback after a failed transaction); direct access to the object's fields would break encapsulation.
- **Implement:** the originator creates mementos of itself and restores from them; the memento is an immutable value object holding the state, readable only by the originator (via nested class or a narrow interface); the caretaker stores mementos and decides when to save/restore, without reading their contents.
- **Pros:** snapshots without violating encapsulation; originator code stays simpler since the caretaker keeps history.
- **Cons:** lots of RAM if mementos are created too often; caretakers must discard obsolete ones; dynamic languages (PHP, Python, JavaScript) cannot guarantee memento state stays untouched.
- **Related:** Command plus Memento for undo (commands perform, mementos save state before). Iterator plus Memento to roll back iteration. A Prototype is sometimes a simpler alternative if the stored state is simple and has no links to external resources.

## Observer
- **Intent:** define a subscription mechanism that notifies multiple objects about events in the object they observe.
- **Use when:** a change in one object may require changes in others and the set of dependents is unknown beforehand or changes dynamically (GUI events, state change notifications); some objects must observe others only temporarily.
- **Implement:** split logic into the publisher (state and events) and subscribers (reactions); publisher holds a subscriber list with subscribe and unsubscribe methods; declare a subscriber interface (usually a single update method with context); publisher calls update on each subscriber when something happens; clients register subscribers.
- **Pros:** Open/Closed; relationships established at runtime.
- **Cons:** subscribers are notified in unpredictable order; forgotten unsubscriptions leak memory.
- **Related:** Mediator can be built on Observer. Compare to Chain of Responsibility, Command and Mediator, as above.

## State
- **Intent:** let an object alter its behavior when its internal state changes, as if it changed class.
- **Use when:** the object behaves differently by state, there are many states, and state code changes often; a class is polluted with big conditionals on its fields; there is duplicated code across similar states and transitions of a state machine.
- **Implement:** pick the context class; declare the state interface with the state-specific methods; create a class per state, each holding a back-reference to the context if needed; the context holds the current state and delegates to it; states trigger transitions by replacing the context's state object (transitions can live in the states, or in the context).
- **Pros:** Single Responsibility; Open/Closed; removes bulky state machine conditionals.
- **Cons:** overkill with few states or states that rarely change.
- **Related:** State and Strategy are structurally identical but State's states know each other and trigger transitions, whereas Strategy's strategies are independent and do not know each other. Both resemble Bridge and Adapter in using composition.

## Strategy
- **Intent:** define a family of algorithms, put each in its own class, and make them interchangeable.
- **Use when:** you want to switch between variants of an algorithm at runtime; many similar classes differ only in one behavior; you want to isolate business logic from algorithm details; a class has a big conditional choosing between algorithm variants.
- **Implement:** identify the algorithm varying within the context; declare a strategy interface; extract each variant into a class; the context holds a strategy reference and exposes a setter; clients choose and pass the strategy.
- **Pros:** swap algorithms at runtime; isolate implementation details; composition instead of inheritance; Open/Closed.
- **Cons:** pointless with only a few rarely changing algorithms; clients must know the differences between strategies to choose; modern languages with function types can pass functions instead of classes.
- **Related:** Strategy changes behavior from outside via composition; Template Method does so via inheritance at class level (static) while Strategy works at object level (runtime). Decorator changes the skin, Strategy the guts.

## Template Method
- **Intent:** define the skeleton of an algorithm in a superclass and let subclasses override particular steps without changing its structure.
- **Use when:** you want to let clients extend only particular steps of an algorithm; several classes have nearly identical algorithms with small differences.
- **Implement:** analyze the algorithm and break it into steps; create the base class with the template method (calling the steps in order) and step methods; abstract steps must be implemented; optional steps have default bodies; add hooks (empty optional steps) at key points; create concrete subclasses implementing steps; the template method itself should not be overridden.
- **Pros:** limit what clients may override; pull duplicated code into the superclass.
- **Cons:** the skeleton may limit; can violate Liskov by suppressing default steps; harder to maintain the more steps there are.
- **Related:** Factory Method is a specialization of Template Method. Template Method uses inheritance; Strategy uses composition.

## Visitor
- **Intent:** separate algorithms from the objects they operate on.
- **Use when:** you must run an operation across all elements of a complex structure (object tree) with different classes; you want to keep auxiliary behaviors out of the primary classes; a behavior makes sense only for some classes in a hierarchy.
- **Implement:** declare a visitor interface with a visit method per concrete element class; give elements an accept method that calls the matching visit method on the visitor (double dispatch); implement concrete visitors; elements stay unchanged when new operations are added.
- **Pros:** Open/Closed for new operations; Single Responsibility; visitors can accumulate state while traversing.
- **Cons:** every time a class is added to the hierarchy, all visitors must be updated; visitors may lack access to private members of elements.
- **Related:** a more powerful Command; works with Composite (run an operation on a whole tree) and Iterator (traverse). Prefer polymorphic methods or pattern-matching where the language supports them and the element set is closed.
