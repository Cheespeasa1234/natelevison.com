/** Every term the glossary explains, with its definition. Text between *asterisks* is bold in the tooltip. */
const glossary: Record<string, string> = {
    "2d array": "An array is a list of things; so a *2D array* is a list of a list of things. Imagine you want to list out all the families in your town; each family is itself a list of people, so you have made a list of lists of people. This is a 2d array.",
    "GPT": "A *GPT*, or a generative pretrained transformer, is a type of LLM. ChatGPT derives its name from this technology.",
    "LLM": "A Large Language Model, or an *LLM*, is a type of AI that predicts and generates one word after another. This is the technology behind Claude, ChatGPT, Gemini, Qwen, and so on.",
    "ai": "Artificial Intelligence, or *AI*, describes any intelligent digital system; this includes simple things like video game enemies, all the way to things like LLMs or self-driving cars.",
    "ai training": "An AI, just like a child or a dog, must be *trained*. It is given a huge number of examples, and using certain mathematical tools, you can reinforce behavior that you do want, and punish behavior that you don't, in order to make the AI do what you want.",
    "api": "An *API*, or Application Programming Interface, consists of functions and protocols that enable one software program or application to interact with another.",
    "applets": "*Applets* were small programs that ran within web browsers but were phased out due to security concerns, as they could execute code on the user's device.",
    "asynchronous": "Things that happen *asynchronously* don't wait for each other to finish, and can come back together later to line back up. Just like multiple construction workers working on different parts of the building- at the end of the day, they come back together to recap.",
    "authorization": "*Authorization* is deciding what a user is allowed to see or do. It usually comes after confirming who they are, using things like passwords and two-factor authentication (2FA).",
    "backend": "The *backend* is the part of a website that the user does not see. It may handle payments, emails, and authorization.",
    "boids simulation": "A *Boids simulation* models emergent behavior, demonstrating how simple rules governing individual agents can lead to complex collective behavior, like bird flocking or fish schooling.",
    "bootstrap": "*Bootstrap* is a UI library commonly used in web development. It provides ready-made components like tables, pictures, and buttons.",
    "bug": "A *bug* is an unintended behavior of a program.",
    "c++": "*C++* is a compiled object-oriented programming language.",
    "cloudflare": "*Cloudflare* is a service that protects websites from hackers and DDoS attacks, and distributes network traffic.",
    "codebase": "The *codebase* is the collection of code used in a project.",
    "commit": "When working on code in steps, you *commit* each step as you complete it. This way, you can go back and see your previous work.",
    "constructor": "In object-oriented programming, when creating an object, you use a *constructor* to make it.",
    "crash": "A *crash* is when a program fails suddenly, and can not continue execution.",
    "css": "*CSS*, or Cascading Style Sheets, is a widely used language for styling websites, allowing designers to control elements' appearance, including colors, sizes, and layouts.",
    "csv": "*CSV*, or Comma Separated Values, is a file format for simple spreadsheets.",
    "debugging": "*Debugging* is the process of identifying and resolving issues in code when it does not perform as intended, ensuring it functions correctly.",
    "deno": "*Deno* is a JavaScript runtime.",
    "digitalocean": "*DigitalOcean* is a cloud hosting service, the service I use to host this website.",
    "dns": "*DNS*, or Domain Name System, is like a phone book of IP addresses, allowing users to type in a website domain instead of an IP every time.",
    "domain": "A *domain* name is the human-readable text associated with a website, standing in for the IP address of the server where the site is hosted.",
    "domain registrar": "A *domain registrar* is a company that sells and manages web domains- like 'google.com', 'minecraft.net', and 'wikipedia.org'.",
    "edge cases": "*Edge cases* are scenarios that fall outside the normal range of operation, often overlooked in testing and leading to unexpected behavior in software.",
    "encryption": "*Encryption* is a method of securing data, often while it is sent over the internet, rendering it unreadable to anyone without the decryption key.",
    "endpoint": "An *endpoint* is one specific address in an API that other programs can send requests to.",
    "entry point": "The *entry point* to a program is the part that runs first. For example, the entry point to a program that simply prints out the time would probably first just get the time of day.",
    "enum": "An enumerated value, or an *enum*, is a type of variable that only permits certain values. For example, an enum of colors would have RED, ORANGE, YELLOW, and so on. An enum has a fixed, finite, and defined set of values, so you must manually choose every possible value. In Rust, each value can also carry extra data with it.",
    "exception": "An *exception* in programming is when some code fails to run properly; it raises an exception, so the code that ran it can 'catch' the exception and deal with it. For example, if some code accidentally tried to read a non-existent file, the code that ran it can catch it and create the file.",
    "express": "*Express* is a simple server software that allows routing and middleware connections to be made much easier.",
    "fizzbuzz": "*FizzBuzz* is a classic programming challenge where numbers from 1 to 100 are printed, with 'fizz' for multiples of 3 and 'buzz' for multiples of 5, and 'fizzbuzz' for multiples of both.",
    "foot gun": "A *foot gun* is a term used in programming to describe some practice or system that will only hurt you later.",
    "frontend": "The *frontend* is the part of a website that the user interacts with. It may be a mobile app, a website, or a web app.",
    "full stack": "*Full stack* describes a project or person that works with both the frontend and the backend, including the database.",
    "game engine": "A *game engine* is a set of libraries or a program meant to simplify or streamline the process of coding video games. It often provides functionality that improves the developer experience and debugging capabilities.",
    "gamemaker": "*GameMaker* Studio is a game engine.",
    "gdscript": "*GDScript* is Godot's own programming language.",
    "github": "*GitHub* is a website that holds Git repositories, hence the name Git Hub.",
    "godot": "*Godot* is a free and open-source game engine that is friendly to beginners.",
    "hard coded": "Something that is *hard coded* is written directly into the code- this means the only way to update it would be to go into the code directly. Say I am developing a patient portal; if I hardcoded the name as 'Nate', it means if I wanted to make the tool work for someone else, I'd have to manually go in there and change the name.",
    "hardcoded": "Something that is *hard coded* is written directly into the code- this means the only way to update it would be to go into the code directly. Say I am developing a patient portal; if I hardcoded the name as 'Nate', it means if I wanted to make the tool work for someone else, I'd have to manually go in there and change the name.",
    "homebrewed": "*Homebrewed* refers to creating something without relying on external services or libraries, often implying a DIY or custom-made approach.",
    "hosting": "*Hosting* is a service that runs backend code, relieving users of server management and often utilizing cloud technology for efficiency.",
    "html": "*HTML*, or HyperText Markup Language, defines the structure and content of web pages, serving as the foundation for web document rendering in browsers.",
    "http": "*HTTP*, or HyperText Transfer Protocol, is the protocol used for most of the web. It handles sending content between computers and websites, including errors and redirects. HTTPS is the encrypted version.",
    "ip": "An *IP* address, or Internet Protocol address, is a numerical label unique to every internet-connected device (there are MANY exceptions to the uniqueness rule).",
    "iterate": "*Iterating* is the process of repeating a set of instructions or operations multiple times, often used in loops to traverse data structures or perform repetitive tasks.",
    "java": "*Java* is a compiled AND interpreted object-oriented programming language.",
    "java swing": "*Java Swing* is a GUI library in the Java programming language that allows for efficient creation of forms, charts, and other basic graphic contexts.",
    "javascript": "*JavaScript* is the dominant programming language for web development, enabling interactive features like animations, games, and dynamic content.",
    "jpanel": "A *JPanel* is a piece of Java Swing that holds other pieces, like buttons, text, and drawings. Windows are built by arranging panels.",
    "js": "*JS* is a common abbreviation for JavaScript, the scripting language widely used in web development for enhancing website interactivity and functionality.",
    "libgdx": "*LibGDX* is a library in Java for game development.",
    "library": "A *library* is a set of tools or utilities designed for a specific purpose, for other programmers to use. For example, if I noticed many people struggled with math in their code, I'd make a library with certain math functions to help them.",
    "linktree": "*Linktree* is a website for social media creators. They link their Linktree page, and on that page, you can see all of their other links (like websites, email addresses, other socials, forms, etc).",
    "magic values": "*Magic values* are hard-coded constants in code that lack context or explanation, making it difficult to understand their purpose or significance.",
    "mca": "*MCA* is Minecraft's own file format, used to save worlds.",
    "modal": "A *modal* is a popup on a website- like an alert, a confirmation, or a form.",
    "mysql": "*MySQL* is a popular database program. It uses a language called SQL to access and update the data.",
    "nbt": "*NBT* is a data format in Minecraft used to store information about creatures, like their position, height, speed, or health. It used to store all item data too, but newer versions mostly replaced that.",
    "nested": "*Nesting* is putting multiple conditional statements or loops inside one another. Although an essential element of programming, using too many nested statements can lead to complex, inefficient, and hard-to-read code.",
    "nesting": "*Nesting* is putting multiple conditional statements or loops inside one another. Although an essential element of programming, using too many nested statements can lead to complex, inefficient, and hard-to-read code.",
    "neural network": "A *neural network* is one form of AI, which uses long math equations that aim to mimic the neurons in an animal's brain.",
    "nginx": "*Nginx* is a versatile server software that efficiently manages multiple backends on a single server, suitable for various tasks, including reverse proxying.",
    "node": "*Node.js* is the program that runs JavaScript, not on websites like usually, but on someone's computer, like any old app.",
    "oop": "*OOP*, or object-oriented programming, is a style of programming that uses object design. That is, it is writing code with reusable, extensible, and protected modules separate from each other with distinct purposes. Though most popular programming languages support it, it is often criticized for its tendency to induce bloated code, excessive boilerplate, and wasted time.",
    "packet": "A *packet* is a small piece of data sent over the internet.",
    "patch": "To *patch* a program is to quickly update it to fix an issue.",
    "port forwarding": "*Port forwarding* allows those with personal computers to respond to public internet traffic, by letting certain traffic through their router.",
    "primitive": "A *primitive* variable is a variable with no smaller parts; like a number. A non-primitive is the opposite, like a person (who has a name, height, and so on), or a restaurant (which has a location, clients, workers, a menu, and so on).",
    "printer": "A *printer* is a fragile and mysterious work of magic, its inner functions far too complex for any form of life on Earth to grasp.",
    "pygame": "*PyGame* is a library in Python used to easily create visuals and games, hence the name, Py (python) Game.",
    "python": "*Python* is an interpreted scripting language. It is very popular for beginners and simple programs. It is also heavily used in the AI world.",
    "refactoring": "To *refactor* code is to restructure it or rename aspects of it, without changing what it does.",
    "reverse proxy": "A *reverse proxy* sits in front of a website's servers to proxy (or direct) traffic appropriately.",
    "rust": "*Rust* is a compiled programming language which prioritizes memory safety and running speed.",
    "script": "A *script* is some code, usually small, that is typically run directly instead of being compiled first.",
    "self hosting": "To *self-host* a website is to run the server yourself, instead of having a service like GitHub Pages do it for you. The server can be your own computer, or one that you rent.",
    "sequelize": "*Sequelize* is a library in JavaScript used to access databases.",
    "server": "A *server* is the physical machine / computer that executes backend code and is responsible for site traffic. It may or may not be running with server software.",
    "signal": "In Godot, a *signal* is a message that one part of a game sends out so that other parts can react to it; like an alert or an event.",
    "slug": "In web development, a *slug* is a piece of the URL that can change a lot. For example, every blog article in my website has its own URL; the name of said article itself is the slug.",
    "soundfont": "A *soundfont* is a set of instrument sounds, usually short recordings, that can be played as notes (typically used in older video games).",
    "sql injection": "*SQL injection* is a classic cybersecurity vulnerability in web forms. When uploading user information from a form into an SQL script, the user data itself may attempt to run SQL code. This is a vulnerability in the category of 'injection' attacks- attacks that seek to inject information or instructions where they should not be.",
    "ssd": "An *SSD*, or Solid-State Drive, is a storage device that uses semiconductor technology, offering faster data access and durability compared to traditional HDDs.",
    "ssh": "*SSH*, or Secure Shell Protocol, enables remote server access through a secure command-line interface, providing a secure way to manage servers.",
    "static site": "A *static site* is a site that sends the same files to everyone- such as the earliest versions of this website. Most websites nowadays have a sign in feature, which disqualifies it from being of the static variety.",
    "sveltekit": "*SvelteKit* is a website development framework; that is, it is a set of utilities, tools, and features for the purpose of making websites. It is the technology behind this website.",
    "syntax": "*Syntax* defines the rules governing the structure and composition of code in a programming language, analogous to the grammatical rules of a natural language.",
    "synth": "A synthesizer, or a *synth*, is an instrument or program that creates sounds electronically, as opposed to playing recordings of real instruments.",
    "tech stack": "A *tech stack* is the set of server software and tools in use by a website. A tech stack includes frontend software, databases, and compilers as well.",
    "thread": "A *thread* is a part of a program that runs by itself, typically given one small task that it can do concurrently with other threads. For example, if I wanted to spell-check the bio of hundreds of users, I'd use many threads to check multiple bios at once.",
    "tween": "To *tween* an object is to smoothly update one of its properties, such as its location, color, or rotation. Tweens are used to animate smoothly between two or more states.",
    "typescript": "*TypeScript* is a superset of JavaScript that adds static typing and other features to the language, providing better error checking and code completion.",
    "ubuntu": "*Ubuntu* is one of the most popular distributions of Linux.",
    "variable": "A *variable* is one item in code that is stored for later. When calculating things or sending data, variables are used to hold one piece of information and manipulate it over and over.",
    "version control": "*Version control* is a practice where the programmer saves their work periodically, so that if they make a mistake, they can go back to previous versions.",
    "vscode": "*VSCode*, or Visual Studio Code, is the most popular code editor, with many features and many user-made extensions. It is the code editor I am using to type this.",
    "xml": "*XML*, or Extensible Markup Language, is a markup language used for storing data. It is the format used to store the metadata of my blog articles, such as their names, the date they were posted, and their tags.",
};

/** Names that turn into ordinary words with an ending, like "expressed". */
const NAMES = new Set(["express", "rust"]);

/**
 * Matches a term as a whole word, in any capitalization, with or without a common ending
 * like "s", "ed", "ing" or "ly". Spelling changes count too, like "libraries" and "iterating".
 * A term right after a period is skipped, since that is a file extension or the end of a name like Node.js.
 * @param term The term to look for
 */
export function termPattern(term: string): RegExp {
    const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // For terms like c++
    const start = escape(term.slice(0, -1));
    const last = escape(term.slice(-1));

    let word = `${start}${last}(?:s|es|ed|ing|ly|ally|${last}ed|${last}ing)?`;
    if (NAMES.has(term.toLowerCase())) word = start + last;
    else if (/[^aeiou]y$/i.test(term)) word = `${start}(?:y|ys|ying|ies|ied)`;
    else if (/e$/i.test(term)) word = `${start}(?:e|es|ed|ely|ing)`;

    return new RegExp(`(?<![\\w.])${word}(?!\\w)`, "i");
}

/**
 * Turns a definition into HTML for its tooltip, with text between asterisks in bold.
 * Anything that looks like a tag, like <p>, is shown as plain text.
 * @param definition The definition as written in the glossary
 */
export function definitionHtml(definition: string): string {
    return definition
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\*(\S|\S[^*]*\S)\*/g, "<b>$1</b>");
}

/** Terms without a definition yet are left out, and longer terms go first, so "java swing" wins over "java". */
const patterns = Object.entries(glossary)
    .filter(([, definition]) => definition !== "")
    .sort(([a], [b]) => b.length - a.length)
    .map(([term, definition]) => ({ tooltip: definitionHtml(definition), regex: termPattern(term) }));

/** The elements that each get their own definitions. */
const BLOCKS = "p, li";

/**
 * Adds definitions to every paragraph and list item in part of a page.
 * @param container The part of the page to look through
 */
export function glossarize(container: HTMLElement) {
    container.querySelectorAll<HTMLElement>(BLOCKS).forEach(glossarizeParagraph);
}

/**
 * Underlines the first mention of each glossary term in a paragraph or list item, and attaches its definition as a tooltip.
 * Only the visible text is searched, so links and other attributes are left alone.
 * @param element The paragraph or list item to add definitions to
 */
export function glossarizeParagraph(element: HTMLElement) {
    for (const { regex, tooltip } of patterns) {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const text = walker.currentNode as Text;
            // Don't put a definition inside of another one
            if (text.parentElement?.closest(".gloss")) continue;
            // A list inside of a list item gets its own turn
            if (text.parentElement?.closest(BLOCKS) !== element) continue;

            const match = regex.exec(text.data);
            if (!match) continue;

            const mention = text.splitText(match.index);
            mention.splitText(match[0].length);
            const span = document.createElement("span");
            span.className = "gloss";
            span.setAttribute("data-tippy-content", tooltip);
            span.setAttribute("data-tippy-allowHTML", "true"); // Without this, tippy shows the bold tags as text
            mention.replaceWith(span);
            span.append(mention);
            break;
        }
    }
}
