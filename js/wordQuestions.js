const wordQuestions = [
    {
        question: "Which feature is used to check spelling and grammar in MS Word?",
        options: ["AutoCorrect", "Thesaurus", "Spelling & Grammar", "Word Count"],
        answer: 2
    },
    {
        question: "What is the default file extension for a document created in MS Word 2007 and newer versions?",
        options: [".doc", ".docx", ".txt", ".rtf"],
        answer: 1
    },
    {
        question: "Which keyboard shortcut is used to save a document?",
        options: ["Ctrl + S", "Ctrl + P", "Ctrl + N", "Ctrl + O"],
        answer: 0
    },
    {
        question: "What is the function of the 'Undo' command?",
        options: ["Reverses the last action", "Repeats the last action", "Deletes the selected text", "Copies the selected text"],
        answer: 0
    },
    {
        question: "Which tool allows you to copy formatting from one place and apply it to another?",
        options: ["Format Painter", "Copy Formatting", "Style Copier", "Clone Format"],
        answer: 0
    },
    {
        question: "In which tab will you find the option to insert a table?",
        options: ["Home", "Insert", "Page Layout", "View"],
        answer: 1
    },
    {
        question: "What does 'Ctrl + B' do?",
        options: ["Italicizes text", "Underlines text", "Bolds text", "Highlights text"],
        answer: 2
    },
    {
        question: "Which orientation is used to print a document horizontally?",
        options: ["Portrait", "Landscape", "Horizontal", "Widescreen"],
        answer: 1
    },
    {
        question: "What is the shortcut key to undo the last action in MS Word?",
        options: ["Ctrl + X", "Ctrl + Y", "Ctrl + Z", "Ctrl + U"],
        answer: 2
    },
    {
        question: "Which feature automatically moves a word that is too long to fit on a line to the beginning of the next line?",
        options: ["Word Wrap", "AutoFormat", "Line Break", "Text Wrapping"],
        answer: 0
    },
    {
        question: "What is a 'Header' in MS Word?",
        options: ["Text that appears at the bottom of every page", "Text that appears at the top of every page", "A large heading at the beginning of a document", "The title of the document"],
        answer: 1
    },
    {
        question: "Which keyboard shortcut is used to select all text in a document?",
        options: ["Ctrl + A", "Alt + A", "Shift + A", "Ctrl + Shift + A"],
        answer: 0
    },
    {
        question: "What is the purpose of the 'Find and Replace' feature?",
        options: ["To find a specific word and replace it with another", "To find lost files", "To replace formatting styles", "To translate text"],
        answer: 0
    },
    {
        question: "Which view is the default view in MS Word?",
        options: ["Web Layout", "Draft", "Print Layout", "Outline"],
        answer: 2
    },
    {
        question: "What does 'Ctrl + I' do?",
        options: ["Inserts an image", "Italicizes selected text", "Increases indent", "Inserts a hyperlink"],
        answer: 1
    },
    {
        question: "How do you insert a page break?",
        options: ["Press Enter repeatedly", "Ctrl + Enter", "Shift + Enter", "Alt + Enter"],
        answer: 1
    },
    {
        question: "What is the function of 'Thesaurus' in Word?",
        options: ["Checks grammar", "Finds synonyms and antonyms", "Translates text", "Counts words"],
        answer: 1
    },
    {
        question: "Which keyboard shortcut aligns text to the center?",
        options: ["Ctrl + C", "Ctrl + E", "Ctrl + L", "Ctrl + J"],
        answer: 1
    },
    {
        question: "What is a 'Footer'?",
        options: ["Text placed at the bottom of the page", "A footnote reference", "The bottom margin", "The last page of a document"],
        answer: 0
    },
    {
        question: "Which tool is best for creating a mailing list to send the same letter to multiple people?",
        options: ["Macros", "Mail Merge", "Templates", "Hyperlinks"],
        answer: 1
    },
    {
        question: "What does 'Ctrl + U' do?",
        options: ["Undoes an action", "Underlines selected text", "Updates the document", "Unlocks the document"],
        answer: 1
    },
    {
        question: "Which tab contains the 'Margins' option?",
        options: ["Home", "Insert", "Page Layout / Layout", "Review"],
        answer: 2
    },
    {
        question: "What is the shortcut key for printing a document?",
        options: ["Ctrl + PrtSc", "Ctrl + P", "Alt + P", "Shift + P"],
        answer: 1
    },
    {
        question: "What is 'Drop Cap'?",
        options: ["A large capital letter at the beginning of a paragraph", "A dropped capital letter in a word", "A capitalization error", "A type of font"],
        answer: 0
    },
    {
        question: "Which feature enables you to type over existing text?",
        options: ["Insert mode", "Overtype mode", "Replace mode", "Edit mode"],
        answer: 1
    },
    {
        question: "What does 'Ctrl + J' do?",
        options: ["Justifies text", "Jumps to a page", "Joins paragraphs", "Inserts a jump break"],
        answer: 0
    },
    {
        question: "Which tab is used to add a watermark?",
        options: ["Insert", "Design / Page Layout", "Review", "View"],
        answer: 1
    },
    {
        question: "What is the purpose of a 'Macro' in Word?",
        options: ["To enlarge text", "To record a series of commands for quick execution", "To check spelling", "To calculate formulas"],
        answer: 1
    },
    {
        question: "Which keyboard shortcut is used to cut selected text?",
        options: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"],
        answer: 2
    },
    {
        question: "What is 'Line Spacing'?",
        options: ["The vertical space between lines of text", "The horizontal space between words", "The space between paragraphs", "The space in the margins"],
        answer: 0
    },
    {
        question: "Which feature is used to create a list with numbers?",
        options: ["Bullets", "Numbering", "Multilevel List", "Sort"],
        answer: 1
    },
    {
        question: "What is the default font size in newer versions of MS Word?",
        options: ["10", "11", "12", "14"],
        answer: 1
    },
    {
        question: "Which keyboard shortcut opens the 'Find' dialog box?",
        options: ["Ctrl + F", "Ctrl + H", "Ctrl + G", "Alt + F"],
        answer: 0
    },
    {
        question: "What does the 'Strikethrough' text effect do?",
        options: ["Draws a line beneath the text", "Draws a line through the middle of the text", "Makes the text wavy", "Highlights the text"],
        answer: 1
    },
    {
        question: "Which tab contains the 'Word Count' tool?",
        options: ["Home", "Insert", "Page Layout", "Review"],
        answer: 3
    },
    {
        question: "What is a 'Hyperlink'?",
        options: ["A fast typing method", "A link to another document, webpage, or place in the document", "A very large link", "A highlighted word"],
        answer: 1
    },
    {
        question: "Which keyboard shortcut aligns text to the right?",
        options: ["Ctrl + R", "Ctrl + L", "Ctrl + C", "Ctrl + J"],
        answer: 0
    },
    {
        question: "What is the shortcut for finding and replacing text?",
        options: ["Ctrl + F", "Ctrl + R", "Ctrl + H", "Ctrl + G"],
        answer: 2
    },
    {
        question: "Which option lets you change the color of the text?",
        options: ["Font Color", "Highlight Color", "Text Fill", "Theme Colors"],
        answer: 0
    },
    {
        question: "What does the 'Format Painter' icon look like?",
        options: ["A paint bucket", "A paintbrush", "A color palette", "A pencil"],
        answer: 1
    },
    {
        question: "How can you insert a symbol that is not on the keyboard?",
        options: ["Type the symbol name", "Use the Symbol command on the Insert tab", "Copy from internet only", "Use Shift + Number keys"],
        answer: 1
    },
    {
        question: "What is the function of 'Track Changes'?",
        options: ["Tracks the time spent on the document", "Keeps a record of who opened the document", "Marks additions, deletions, and formatting changes", "Tracks the word count"],
        answer: 2
    },
    {
        question: "Which key moves the cursor to the beginning of a line?",
        options: ["End", "Home", "Page Up", "Ctrl + Left Arrow"],
        answer: 1
    },
    {
        question: "What is the default font in MS Word 2007 and later?",
        options: ["Times New Roman", "Arial", "Calibri", "Comic Sans"],
        answer: 2
    },
    {
        question: "Which shortcut key combination is used to redo an action?",
        options: ["Ctrl + Z", "Ctrl + X", "Ctrl + Y", "Ctrl + R"],
        answer: 2
    },
    {
        question: "What does 'Superscript' mean?",
        options: ["Text sits slightly below the normal line of text", "Text sits slightly above the normal line of text", "Text is bolder", "Text is larger"],
        answer: 1
    },
    {
        question: "Which feature is used to add a predetermined background to a document?",
        options: ["Watermark", "Page Color", "Page Borders", "Themes"],
        answer: 1
    },
    {
        question: "What is the maximum zoom percentage in MS Word?",
        options: ["100%", "200%", "400%", "500%"],
        answer: 3
    },
    {
        question: "Which tab is used to insert a footnote?",
        options: ["Insert", "Review", "References", "Page Layout"],
        answer: 2
    },
    {
        question: "What does 'Ctrl + K' do?",
        options: ["Cuts text", "Inserts a hyperlink", "Opens a new document", "Keeps text together"],
        answer: 1
    }
];
