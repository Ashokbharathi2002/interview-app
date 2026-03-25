const embeddedQuestions = [
    {
        question: "What is an embedded system?",
        options: ["A general-purpose computer", "A computer system with a dedicated function within a larger mechanical or electrical system", "A software application for editing text", "A type of operating system"],
        answer: 1
    },
    {
        question: "Which of the following is an example of an embedded system?",
        options: ["Desktop PC", "Laptop", "Digital Camera", "Mainframe Computer"],
        answer: 2
    },
    {
        question: "What is the core component of an embedded system?",
        options: ["Hard Disk", "Microcontroller or Microprocessor", "Monitor", "Keyboard"],
        answer: 1
    },
    {
        question: "A Real-Time Operating System (RTOS) guarantees:",
        options: ["Maximum memory usage", "High internet speed", "A predictable response time to events", "Advanced graphical user interfaces"],
        answer: 2
    },
    {
        question: "Which memory type is primarily used to store the firmware in an embedded system?",
        options: ["SRAM", "DRAM", "Flash Memory/ROM", "Virtual Memory"],
        answer: 2
    },
    {
        question: "What is the function of a Watchdog Timer?",
        options: ["To keep track of actual time", "To reset the system if it hangs or crashes", "To measure code execution speed", "To manage power consumption"],
        answer: 1
    },
    {
        question: "I2C is an abbreviation for:",
        options: ["Internal Integrated Circuit", "Inter-Integrated Circuit", "Internet Integrated Communication", "Internal Interface Control"],
        answer: 1
    },
    {
        question: "How many lines does the I2C protocol use?",
        options: ["1 (Data)", "2 (SDA and SCL)", "3 (MISO, MOSI, SCK)", "4 (TX, RX, CTS, RTS)"],
        answer: 1
    },
    {
        question: "SPI stands for:",
        options: ["Serial Peripheral Interface", "System Power Indicator", "Standard Protocol Interface", "Synchronous Parallel Interface"],
        answer: 0
    },
    {
        question: "Which communication protocol is usually faster: SPI or I2C?",
        options: ["I2C", "SPI", "They are exactly the same speed", "UART"],
        answer: 1
    },
    {
        question: "UART stands for:",
        options: ["Universal Asynchronous Receiver-Transmitter", "Unified Access Right Transfer", "Universal Analog Receiver-Transmitter", "Unitized Asynchronous Relay Transmitter"],
        answer: 0
    },
    {
        question: "What does GPIO stand for?",
        options: ["General Purpose Input/Output", "Gateway Process Internal Operation", "Global Pin Input Object", "General Program Instruction Output"],
        answer: 0
    },
    {
        question: "Which of the following is a characteristic of a hard real-time system?",
        options: ["Missing a deadline decreases system performance but is acceptable", "Missing a deadline is considered a total system failure", "There are no deadlines", "It runs solely on hardware without software"],
        answer: 1
    },
    {
        question: "Which component converts analog real-world signals into digital format?",
        options: ["DAC", "ADC", "PWM", "UART"],
        answer: 1
    },
    {
        question: "What does DAC stand for?",
        options: ["Digital to Analog Converter", "Direct Access Controller", "Data Acquisition Center", "Digital Audio Channel"],
        answer: 0
    },
    {
        question: "Pulse Width Modulation (PWM) is commonly used to:",
        options: ["Transmit large files over the internet", "Read push buttons", "Control the power delivered to electrical devices like motors or LEDs", "Store data permanently"],
        answer: 2
    },
    {
        question: "Which architecture separates the memory spaces for instructions and data?",
        options: ["Von Neumann architecture", "Harvard architecture", "ARM architecture", "RISC architecture"],
        answer: 1
    },
    {
        question: "What is an Interrupt Service Routine (ISR)?",
        options: ["A function that periodically checks the status of pins", "A software loop", "A function executed in response to a hardware or software interrupt", "A debugging tool"],
        answer: 2
    },
    {
        question: "What is polling?",
        options: ["Waiting for a hardware signal to interrupt the CPU", "The CPU continuously checking the status of a device or pin", "A method for wireless communication", "Allocating memory at runtime"],
        answer: 1
    },
    {
        question: "Which is usually more CPU-efficient for waiting on external events?",
        options: ["Polling", "Interrupts", "Running a while(true) loop", "Disabling timers"],
        answer: 1
    },
    {
        question: "What is deeply embedded software?",
        options: ["Software hidden from the user, interacting directly with hardware", "Software used in deep sea submarines", "Software that requires a lot of ROM", "Machine learning software"],
        answer: 0
    },
    {
        question: "Which programming language is most predominantly used in embedded systems programming?",
        options: ["Java", "Python", "C / C++", "JavaScript"],
        answer: 2
    },
    {
        question: "What does 'volatile' keyword signify in C programming for embedded systems?",
        options: ["The variable is easily explosive", "The value of the variable may change at any time without any action taken by the code", "The variable is stored in ROM", "The variable cannot be changed"],
        answer: 1
    },
    {
        question: "What is a Bootloader?",
        options: ["A device that charges the battery", "A small program that loads the main application into the microcontroller upon startup", "A tool used to write C code", "A hardware switch"],
        answer: 1
    },
    {
        question: "Which protocol is widely used in automotive networks?",
        options: ["HTTP", "CAN (Controller Area Network)", "FTP", "I2C"],
        answer: 1
    },
    {
        question: "What happens when a stack overflow occurs in an embedded micro?",
        options: ["The system automatically expands memory", "The processor speeds up", "Memory corruption leading to unpredictable behavior or crashes", "The system enters sleep mode"],
        answer: 2
    },
    {
        question: "In an RTOS, what is a Mutex?",
        options: ["A mathematical algorithm", "A tool for mutual exclusion to prevent race conditions on shared resources", "A hardware timer", "A priority scheduling protocol"],
        answer: 1
    },
    {
        question: "What is priority inversion?",
        options: ["When a high priority task executes faster than a low priority task", "When a low priority task holds a resource needed by a high priority task, blocking it", "When the OS assigns random priorities", "When tasks are executed in reverse order"],
        answer: 1
    },
    {
        question: "What solves the priority inversion problem?",
        options: ["Priority Inheritance", "Round Robin Scheduling", "Disabling Interrupts", "More RAM"],
        answer: 0
    },
    {
        question: "What is DMA (Direct Memory Access)?",
        options: ["Accessing memory over the internet", "A feature allowing peripherals to bypass the CPU and read/write directly to memory", "A CPU instruction set", "Manual memory management in C"],
        answer: 1
    },
    {
        question: "Which one is an advantage of DMA?",
        options: ["Reduces CPU load during data transfers", "Increases CPU clock speed", "Generates complex graphics", "Makes the code easier to read"],
        answer: 0
    },
    {
        question: "A cross-compiler is used to:",
        options: ["Compile code faster", "Compile code on one architecture (e.g., x86 PC) to run on another architecture (e.g., ARM microcontroller)", "Identify syntax errors", "Compile C++ and Java simultaneously"],
        answer: 1
    },
    {
        question: "What is JTAG primarily used for in embedded systems?",
        options: ["Wireless communication", "Debugging and boundary scanning of microcontrollers and processors", "Power management", "Generating audio signals"],
        answer: 1
    },
    {
        question: "What is an emulator in the context of embedded systems?",
        options: ["A video game system", "Hardware or software that duplicates the functions of one system using a different system", "A fast compiler", "A type of EEPROM"],
        answer: 1
    },
    {
        question: "What does the linker do in the build process?",
        options: ["Translates C code to Assembly", "Combines object files and libraries into a single executable map/binary", "Uploads code to the micro", "Checks for syntax errors"],
        answer: 1
    },
    {
        question: "RISC architecture features:",
        options: ["A large set of highly complex instructions", "A small, highly optimized set of instructions", "No CPU registers", "No caching mechanism"],
        answer: 1
    },
    {
        question: "CISC stands for:",
        options: ["Complex Instruction Set Computer", "Common Integrated System Controller", "Custom Instruction System Code", "Central Intelligence Signal Chip"],
        answer: 0
    },
    {
        question: "EEPROM stands for:",
        options: ["Energy Efficient Programmable Read-Only Memory", "Electrically Erasable Programmable Read-Only Memory", "Easy Execution Program ROM", "Electronic Embedded Protocol ROM"],
        answer: 1
    },
    {
        question: "What is debouncing?",
        options: ["Preventing mechanical switch contacts from generating multiple false signals", "Making a rubber ball bounce higher", "Resetting a microcontroller", "Clearing a buffer"],
        answer: 0
    },
    {
        question: "What is the common role of a decoupling capacitor?",
        options: ["To filter out high-frequency noise and stabilize the power supply to ICs", "To generate clock signals", "To store code", "To amplify analog signals"],
        answer: 0
    },
    {
        question: "What is firmware?",
        options: ["A soft material used in PC cases", "Software programmed into ROM or Flash memory that provides low-level control for hardware", "A type of firewall", "A cloud-based application"],
        answer: 1
    },
    {
        question: "Which endianness stores the Most Significant Byte first?",
        options: ["Big-Endian", "Little-Endian", "Middle-Endian", "Mixed-Endian"],
        answer: 0
    },
    {
        question: "What is Context Switching in an RTOS?",
        options: ["Changing the source code editor", "Saving the state of one task and loading the state of another for multitasking", "Switching from DC to AC power", "Rebooting the CPU"],
        answer: 1
    },
    {
        question: "What is the primary difference between a microcontroller and a microprocessor?",
        options: ["Microprocessors are smaller", "Microcontrollers have built-in memory and peripherals on the same chip", "Microprocessors use less power", "Microcontrollers do not have ALUs"],
        answer: 1
    },
    {
        question: "What does a Logic Analyzer do?",
        options: ["Analyzes C Code for logic bugs", "Captures and displays multiple digital signals in a circuit", "Measures the temperature of logic gates", "Predicts random numbers"],
        answer: 1
    },
    {
        question: "Which standard defines floating-point arithmetic format in hardware?",
        options: ["IEEE 802.11", "IEEE 754", "ISO 9001", "RS-232"],
        answer: 1
    },
    {
        question: "RS-232 is most closely associated with which communication type?",
        options: ["I2C", "SPI", "UART / Serial communication", "USB"],
        answer: 2
    },
    {
        question: "What is a 'bare-metal' application?",
        options: ["A program running on a circuit board with no enclosure", "A program that interacts directly with hardware without an operating system", "An application written entirely in binary", "A stripped-down version of Windows"],
        answer: 1
    },
    {
        question: "What does SoC mean?",
        options: ["System on a Chip", "Serial Output Controller", "Standard Object Code", "Silicon Oscillator Circuit"],
        answer: 0
    },
    {
        question: "Which of the following is an open-source electronics platform often used for embedded system prototyping?",
        options: ["Cisco Router", "Arduino", "Microsoft Office", "Oracle Database"],
        answer: 1
    }
];
