import { useContext, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'
import { StudentContext } from './StudentContext'
import type { Student } from './studentData'

type FormErrors = {
    name?: string,
    id?: string,
    major?: string,
    gpa?: string,
}

export default function AddStudentForm() {
    let { students, addStudent } = useContext(StudentContext)

    let [name, setName] = useState<string>("")
    let [id, setId] = useState<string>("")
    let [major, setMajor] = useState<string>("")
    let [gpa, setGpa] = useState<string>("")
    let [courses, setCourses] = useState<string>("")
    let [errors, setErrors] = useState<FormErrors>({})
    let [successMessage, setSuccessMessage] = useState<string>("")

    // success notification: hide it automatically after 3 seconds
    useEffect(() => {
        if (successMessage === "") {
            return
        }
        let timer = setTimeout(() => {
            setSuccessMessage("")
        }, 3000)

        return () => {
            clearTimeout(timer)
        }
    }, [successMessage])

    function validate(): FormErrors {
        let newErrors: FormErrors = {}

        if (name.trim() === "") {
            newErrors.name = "Full name is required"
        }

        let trimmedId: string = id.trim()
        if (trimmedId === "") {
            newErrors.id = "Student ID is required"
        } else if (!/^\d+$/.test(trimmedId)) {
            newErrors.id = "Student ID must contain digits only"
        } else if (students.some((s) => s.id === trimmedId)) {
            newErrors.id = "This Student ID already exists"
        }

        if (major.trim() === "") {
            newErrors.major = "Major is required"
        }

        if (gpa.trim() === "") {
            newErrors.gpa = "GPA is required"
        } else if (isNaN(Number(gpa))) {
            newErrors.gpa = "GPA must be a number"
        } else if (Number(gpa) < 0 || Number(gpa) > 4.0) {
            newErrors.gpa = "GPA must be between 0 and 4.0"
        }

        return newErrors
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault() // stop the browser from reloading the page

        let newErrors: FormErrors = validate()
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) {
            return // at least one error, so do not add the student
        }

        let newStudent: Student = {
            id: id.trim(),
            name: name.trim(),
            avatar: "",
            gpa: Number(gpa),
            major: major.trim(),
            courses: courses.split(",").map((c) => c.trim()).filter((c) => c !== ""),
        }
        addStudent(newStudent)

        // reset the form
        setName("")
        setId("")
        setMajor("")
        setGpa("")
        setCourses("")
        setErrors({})

        setSuccessMessage(`${newStudent.name} was added successfully!`)
    }

    return (
        <>
            {
                (successMessage !== "") ? (
                    <div className="toast" role="status">{successMessage}</div>
                ) : null
            }

            <form className="studentForm" onSubmit={handleSubmit}>
                <div className="formField">
                    <label>Full Name</label>
                    <input type="text" value={name} onChange={(e) => { setName(e.target.value) }}></input>
                    {errors.name && <p className="errorText">{errors.name}</p>}
                </div>

                <div className="formField">
                    <label>Student ID</label>
                    <input type="text" value={id} onChange={(e) => { setId(e.target.value) }}></input>
                    {errors.id && <p className="errorText">{errors.id}</p>}
                </div>

                <div className="formField">
                    <label>Major</label>
                    <input type="text" value={major} onChange={(e) => { setMajor(e.target.value) }}></input>
                    {errors.major && <p className="errorText">{errors.major}</p>}
                </div>

                <div className="formField">
                    <label>GPA (0 - 4.0)</label>
                    <input type="text" value={gpa} onChange={(e) => { setGpa(e.target.value) }}></input>
                    {errors.gpa && <p className="errorText">{errors.gpa}</p>}
                </div>

                <div className="formField">
                    <label>Courses (comma-separated)</label>
                    <input
                        type="text"
                        placeholder="Algorithms, Databases, Networks"
                        value={courses}
                        onChange={(e) => { setCourses(e.target.value) }}
                    ></input>
                </div>

                <button className="submitButton" type="submit">Add Student</button>
            </form>
        </>
    )
}