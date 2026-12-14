let student =[ {
    name: "Rapheal Daniel",
    score: 50,
    Department: "Backend Development",

},

{
    name: "Solomon Joseph",
    score: 89,
    Department: "Backend Development",
},

{
    name: "Michael Johnson",
    score: 21,
    Department: "Backend Development",
},
{
    name: "Emily Davis",
    score: 53,
    Department: "Backend Development",  
},
{
    name: "David Adeleke",
    score: 60,
    Department: "Backend Development",
},
{
    name: "Sarah Esther",
    score: 15,
    Department: "Backend Development",  
}
]

// 1. Add a new student using push()

student.push({
    name: "Peter Nelson",
    score: 67,
    Department: "Backend Development"
});

console.log("student", student);

// 2. Display all students and their results
for (let i = 0; i < student.length; i++) {
    if (student[i].score >= 50) {
        console.log(student[i].name + " has passed with a score of " + student[i].score);
    } else {
        console.log(student[i].name + " has failed with a score of " + student[i].score);
    }
}
console.log( student[student.length - 1].Department);



// 3. Calculate average score
function calculateAverage() {
    let total = 0;
for(let i = 0; i < student.length; i++) {
    total += student[i].score;
}
return total / student.length;  
}

console.log("Average Score:", calculateAverage());


//display student with the highest score
let highestScore = 0;
let topStudent = "";

for (let i = 0; i < student.length; i++) {
    if (student[i].score > highestScore) {
        highestScore = student[i].score;
        topStudent = student[i].name;
    }
    console.log("The student with the highest score is " + topStudent + " with a score of " + highestScore);
}


// map/ filter. 

let passedStudents = student.filter(function(student) {
    return student.score >= 50;
});

console.log("Passed Students:", passedStudents);

let studentNames = student.map(function(student) {
    return student.name;
});

console.log("Student Names:", studentNames);