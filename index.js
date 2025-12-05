const path = require('path')
const { EventEmitter } = require('events')
const events = new EventEmitter()
const fs = require('fs')
const mypath = '/Users/shahd/Documents/RouteDiploma/Assignments/assignment2/index.js'

// 1-Write a function that logs the current file path and directory.
function QuestionOne() {
    console.log("Question 1");
    console.log("Current file path:", __filename);
    console.log("Current directory path:", __dirname);


}
QuestionOne()

// ------------------------------------------------------------------------------------------
// 2-Write a function that takes a file path and returns its file name.
function QuestionTwo() {
    console.log("Question 2");
    console.log("File Name:", path.basename(mypath));

}
QuestionTwo()

// ------------------------------------------------------------------------------------------
// 3-Write a function that builds a path from an object
function QuestionThree() {
    console.log("Question 3");
    console.log(path.parse(mypath));
    const formattedPath = {
        root: '/',
        dir: '/Users/shahd/Documents/RouteDiploma/Assignments/assignment2',
        base: 'index.js',
        ext: '.js',
        name: 'index'
    }
    console.log(path.format(formattedPath));

}
QuestionThree()
//------------------------------------------------------------------------------------------
//4-Write a function that returns the file extension from a given file path.
function QuestionFour() {
    console.log("Question 4");
    console.log(path.extname(mypath));
}
QuestionFour()
////------------------------------------------------------------------------------------------
//5-Write a function that parses a given path and returns its name and ext.
function QuestionFive() {
    console.log("QUestion 5");

    const format = path.parse(mypath);
    return {
        name: format.name,
        ext: format.ext

    }
}
console.log(QuestionFive());
//------------------------------------------------------------------------------------------
//6-Write a function that checks whether a given path is absolute.
function QuestionSix() {
    console.log("Question 6");

    console.log(path.isAbsolute(mypath));

}
QuestionSix()
//------------------------------------------------------------------------------------------
//7-Write a function that joins multiple segments
function QuestionSeven(...segments) {
    // hena estkhdmt rest para,eter ashan ady ay 3add segment ana ayzah law msh m7dda 
    console.log("Question 7");
    return path.join(...segments)

}
console.log(QuestionSeven("src", "components", "apps", "apps.js"));
//------------------------------------------------------------------------------------------
//8-Write a function that resolves a relative path to an absolute one.
function Questioneight() {
    console.log("Question 8");
    const relativepath = 'index.js'
    return path.resolve(relativepath);
}
console.log(Questioneight());
//------------------------------------------------------------------------------------------
//9-Write a function that joins two paths.
function QuestionNine(x, y) {
    console.log("Question 9");
    return path.join(x, y);

}
const x = '/Users/shahd/Documents/RouteDiploma/'
const y = 'Assignments/assignment2/index.js'
console.log(QuestionNine(x, y));
//------------------------------------------------------------------------------------------
//10-Write a function that deletes a file asynchronously.
function QuestionTen(filepath) {
    console.log("Question 10");
    // unlink is used to delete file async
    fs.unlink(filepath, (err) => {
        if (err) {
            console.log("file already deleted", err);
        }
        else {
            console.log(`the ${path.basename(filepath)} deleted`);
        }
    })

}
QuestionTen("test.txt")
//------------------------------------------------------------------------------------------
//11-Write a function that creates a folder synchronously.
function QuestionEleven(folder) {
    console.log("Question 11");

    if (!fs.existsSync(folder)) {   //check el awel folder mawgod wala la hena baaolo law folder msh mawgod e3mlo 
        fs.mkdirSync(folder);
        console.log(`Folder "${folder}" created successfully.`);
    } else {
        console.log(`Folder "${folder}" already exists.`);
    }

}
QuestionEleven("assignment3")
// ------------------------------------------------------------------------------------------
// 12-Create an event emitter that listens for a "start" event and logs a welcome message.
function QuestionTwelve() {
    console.log("Question 12");

    // momken aktbha kda w ab3t message fl parameter 
    // events.on("start", (msg) => {
    //     console.log(msg);
    // })
    events.on("start", () => {
        console.log("welcome message");
    })
    events.emit("start")
}
QuestionTwelve()
// ------------------------------------------------------------------------------------------
// 13-Emit a custom "login" event with a username parameter.
function Question13() {
    console.log("Question 13");

    events.on("login", (username) => {
        console.log(`User logged in : ${username}`);

    })
    events.emit("login", "shahd")

}
Question13()
// ------------------------------------------------------------------------------------------
// 14-Read a file synchronously and log its contents.

let notes
function Question14() {
    console.log("Question 14");
    notes = fs.readFileSync("notes.txt", "utf8")
    console.log(notes);

}
Question14()
// ------------------------------------------------------------------------------------------
// 15-Write asynchronously to a file.
function Question15() {
    console.log("Question 15");
    fs.writeFile("notes.txt", "thisss is async saved!!", "utf8", (err) => {
        if (err) {
            console.log(err);

        } else {
            console.log("file updates successfully ");

        }
    })
}
Question15()
// ------------------------------------------------------------------------------------------
// 16-Check if a directory exists.

function Question16(dirpath) {
    console.log("Question 16");
    // existssync ashan a check bsor3a eza kan folder aw file mawgod wala la 
    if (fs.existsSync(dirpath)) {
        console.log(`directory ${dirpath} exists`);
    }

    else {
        console.log(`directory ${dirpath} does not exists`);
    }
}
Question16('/Users/shahd/Documents/RouteDiploma/Assignments/assignment2')
// ------------------------------------------------------------------------------------------
// 17-Write a function that returns the OS platform and CPU architecture.
const os = require('os')
function Question17() {
    console.log("platform:", os.platform());
    console.log("CPU architecture:", os.arch());
}
Question17()