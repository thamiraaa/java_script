import { useContext } from "react";
import { StudentContext } from "@/StudentContext";

const Parent = () => {
    const StudentName = useContext(StudentContext);

    return (
        <div>
            <h2>Parent Component</h2>
            <h3>Welcome, {StudentName}</h3>
        </div>
    );
};

export default Parent;