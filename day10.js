const userList = [
    {
        id: 1,
        name: "Ashesh",
        role: "Lecturer",
        faculty: ["html,Js", "react", "nodejs"],
        experience: 5,
    },
    {
        id: 2,
        name: "Rajesh",
        role: "Student",
        faculty: ["react", "Math"],
    },
    {
        id: 3,
        name: undefined,
        role: "Lecturer",
        faculty: ["html,Js", "react", ".net"],
        experience: 4,
    },
];

// Function to get formatted users by role
function getFormattedUsersByRole(role) {
    return userList
        .filter(user => user.role === role)
        .map(user => {
            if (role === "Lecturer") {
                return {
                    name: user.name || "NA",
                    experience: user.experience !== undefined ? user.experience : "NA"
                };
            } else if (role === "Student") {
                return { name: user.name || "NA" };
            }
        });
}

// Example outputs
console.log("Lecturers:", getFormattedUsersByRole("Lecturer"));
console.log("Students:", getFormattedUsersByRole("Student"));
