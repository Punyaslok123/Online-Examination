const questionBank = {

  // ================== JAVASCRIPT ==================
  js: [
    { question: "JavaScript runs in?", options: ["Compiler","Browser","Database","OS"], answer: 1 },
    { question: "Which keyword declares variable?", options: ["var","int","string","float"], answer: 0 },
    { question: "Strict equality operator?", options: ["=","==","===","!="], answer: 2 },
    { question: "DOM stands for?", options: ["Data Object Model","Document Object Model","Digital Object Model","None"], answer: 1 },
    { question: "Which loop runs at least once?", options: ["for","while","do-while","foreach"], answer: 2 },
    { question: "Convert JSON to object?", options: ["JSON.stringify","JSON.parse","parseJSON","convert"], answer: 1 },
    { question: "Single-line comment?", options: ["#","//","<!-- -->","**"], answer: 1 },
    { question: "Add element at end of array?", options: ["push","pop","shift","unshift"], answer: 0 },
    { question: "localStorage stores data?", options: ["Session","Temporary","Permanent","Server"], answer: 2 },
    { question: "Stop a loop?", options: ["exit","stop","break","return"], answer: 2 },
    { question: "Click event?", options: ["onhover","onclick","onchange","onpress"], answer: 1 },
    { question: "JS is ___ typed?", options: ["Static","Strong","Dynamic","Weak"], answer: 2 },
    { question: "Select element by id?", options: ["querySelector","getId","getElementById","select"], answer: 2 },
    { question: "Console output method?", options: ["print","log","console.log","output"], answer: 2 },
    { question: "Exception handling?", options: ["try-catch","if","switch","throw"], answer: 0 }
  ],

  // ================== PYTHON ==================
  python: [
    { question: "Python is ___ language?", options: ["Compiled","Interpreted","Binary","Assembly"], answer: 1 },
    { question: "Print output?", options: ["echo","print","printf","console"], answer: 1 },
    { question: "Comment symbol?", options: ["//","#","<!--","**"], answer: 1 },
    { question: "List is ___?", options: ["Immutable","Mutable","Static","Fixed"], answer: 1 },
    { question: "Tuple is ___?", options: ["Mutable","Immutable","Dynamic","Flexible"], answer: 1 },
    { question: "File extension?", options: [".pt",".py",".p",".python"], answer: 1 },
    { question: "Keyword for function?", options: ["func","define","def","function"], answer: 2 },
    { question: "Loop in python?", options: ["for","foreach","repeat","loop"], answer: 0 },
    { question: "Which is dictionary?", options: ["[]","()","{}","<>"], answer: 2 },
    { question: "Python supports OOPS?", options: ["Yes","No","Partial","Optional"], answer: 0 },
    { question: "Indentation used for?", options: ["Decoration","Syntax","Comments","Output"], answer: 1 },
    { question: "Logical AND?", options: ["&&","and","AND","&"], answer: 1 },
    { question: "Import module?", options: ["include","import","using","require"], answer: 1 },
    { question: "Exception keyword?", options: ["try","catch","throw","handle"], answer: 0 },
    { question: "Read input?", options: ["scan","input","read","get"], answer: 1 }
  ],

  // ================== JAVA ==================
  java: [
    { question: "Java is ___?", options: ["Dependent","Independent","Script","Markup"], answer: 1 },
    { question: "JVM stands for?", options: ["Java Virtual Machine","Java Variable Method","Joint VM","None"], answer: 0 },
    { question: "Main method return type?", options: ["int","void","string","boolean"], answer: 1 },
    { question: "Supports multiple inheritance?", options: ["Yes","No","Partial","Optional"], answer: 1 },
    { question: "Package keyword?", options: ["import","package","include","define"], answer: 1 },
    { question: "Class keyword?", options: ["struct","class","define","object"], answer: 1 },
    { question: "Entry point method?", options: ["start","main","run","init"], answer: 1 },
    { question: "Java is ___ typed?", options: ["Dynamic","Static","Weak","Loose"], answer: 1 },
    { question: "Parent class?", options: ["super","base","parent","object"], answer: 0 },
    { question: "Exception handling?", options: ["try-catch","if","switch","throw"], answer: 0 },
    { question: "Loop keyword?", options: ["repeat","for","iterate","loop"], answer: 1 },
    { question: "Object creation?", options: ["new","create","malloc","make"], answer: 0 },
    { question: "String is ___?", options: ["Mutable","Immutable","Dynamic","Static"], answer: 1 },
    { question: "Array index starts at?", options: ["0","1","-1","Any"], answer: 0 },
    { question: "Method overloading is?", options: ["Runtime","Compile time","Dynamic","Late"], answer: 1 }
  ],

  // ================== OOPS ==================
  oops: [
    { question: "OOPS stands for?", options: ["Object Oriented Programming","Open Object","Optional","None"], answer: 0 },
    { question: "Data hiding?", options: ["Abstraction","Encapsulation","Inheritance","Polymorphism"], answer: 1 },
    { question: "Code reusability?", options: ["Polymorphism","Inheritance","Abstraction","Encapsulation"], answer: 1 },
    { question: "Runtime polymorphism?", options: ["Overloading","Overriding","Encapsulation","Abstraction"], answer: 1 },
    { question: "Compile-time polymorphism?", options: ["Overloading","Overriding","Inheritance","Object"], answer: 0 },
    { question: "Parent class is?", options: ["Base","Derived","Child","Object"], answer: 0 },
    { question: "Child class is?", options: ["Base","Derived","Parent","Super"], answer: 1 },
    { question: "Which is NOT OOPS?", options: ["Encapsulation","Inheritance","Compilation","Polymorphism"], answer: 2 },
    { question: "Hiding implementation?", options: ["Abstraction","Encapsulation","Inheritance","Overriding"], answer: 0 },
    { question: "IS-A relationship?", options: ["Encapsulation","Inheritance","Aggregation","Composition"], answer: 1 },
    { question: "HAS-A relationship?", options: ["Inheritance","Aggregation","Polymorphism","Abstraction"], answer: 1 },
    { question: "Method signature?", options: ["Name only","Params only","Name + Params","Return type"], answer: 2 },
    { question: "Object is?", options: ["Blueprint","Instance","Method","Variable"], answer: 1 },
    { question: "Class is?", options: ["Object","Blueprint","Method","Variable"], answer: 1 },
    { question: "Constructor is?", options: ["Method","Variable","Class","Block"], answer: 0 }
  ],

  // ================== AI & ML ==================
  aiml: [
    { question: "ML is subset of?", options: ["AI","DB","OS","Network"], answer: 0 },
    { question: "Supervised learning?", options: ["K-means","Linear Regression","PCA","Apriori"], answer: 1 },
    { question: "Unsupervised example?", options: ["Regression","Classification","Clustering","Prediction"], answer: 2 },
    { question: "AI means?", options: ["Artificial Intelligence","Auto Info","Advanced Input","None"], answer: 0 },
    { question: "Training requires?", options: ["UI","Data","CSS","HTML"], answer: 1 },
    { question: "Test data used for?", options: ["Training","Validation","Prediction","Storage"], answer: 2 },
    { question: "Overfitting means?", options: ["High bias","High variance","Low accuracy","Under training"], answer: 1 },
    { question: "Classification output?", options: ["Label","Number","Cluster","Image"], answer: 0 },
    { question: "Regression output?", options: ["Label","Class","Value","Group"], answer: 2 },
    { question: "Feature means?", options: ["Input","Output","Model","Loss"], answer: 0 },
    { question: "Loss function used for?", options: ["Training","Testing","UI","Storage"], answer: 0 },
    { question: "Neural network basic unit?", options: ["Node","Neuron","Layer","Weight"], answer: 1 },
    { question: "Deep learning uses?", options: ["Few layers","Many layers","No layers","One layer"], answer: 1 },
    { question: "Accuracy measures?", options: ["Errors","Correct predictions","Loss","Speed"], answer: 1 },
    { question: "AI goal?", options: ["Automation","Intelligence","Prediction","All"], answer: 3 }
  ]
};

const subject = localStorage.getItem("subject");
const questions = questionBank[subject];
