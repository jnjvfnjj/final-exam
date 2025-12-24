// Максимально простая версия
export const enhanceStudents = (students: any[]) => {
    return students.map((student, index) => ({
        ...student,
        email: "student@edu.com",
        phone: "+7 (777) 000-00-00",
        description: "Студент университета",
        skills: ["JavaScript", "React"],
        courses: ["Программирование"],
        achievements: ["Участник"]
    }));
};

export const getStudentImage = (student: any, index: number) => {
    // Просто используем цветные аватары
    const colors = ['4f46e5', '059669', 'dc2626'];
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(student.fullName.split(' ')[0])}&background=${colors[index % colors.length]}&color=fff&size=200`;
};