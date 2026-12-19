export type Student = {
    id: string,
    name: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: string[],
}

export const studentData: Student[] = [
    {
        id: "2301001",
        name: "Aisha Rahman",
        avatar: "/avatars/avatar1.svg",
        gpa: 3.85,
        major: "Computer Science",
        courses: ["Advanced Web Tech", "Algorithms", "Databases"],
    },
    {
        id: "2301002",
        name: "Tanvir Hasan",
        avatar: "/avatars/avatar2.svg",
        gpa: 3.4,
        major: "Software Engineering",
        courses: ["Software Design", "Networks"],
    },
    {
        id: "2301003",
        name: "Nusrat Jahan",
        avatar: "/avatars/avatar3.svg",
        gpa: 3.95,
        major: "Data Science",
        courses: ["Machine Learning", "Statistics", "Python"],
    },
    {
        id: "2301004",
        name: "Rafiul Karim",
        avatar: "/avatars/avatar4.svg",
        gpa: 2.9,
        major: "Electrical Engineering",
        courses: ["Circuits", "Signals"],
    },
    {
        id: "2301005",
        name: "Mehedi Hasan",
        avatar: "/avatars/avatar5.svg",
        gpa: 3.1,
        major: "Computer Science",
        courses: ["Operating Systems", "Compilers", "Algorithms", "Discrete Math"],
    },
    {
        id: "2301006",
        name: "Sadia Islam",
        avatar: "/avatars/avatar6.svg",
        gpa: 3.65,
        major: "Business Analytics",
        courses: ["Marketing", "Excel", "Statistics"],
    },
]