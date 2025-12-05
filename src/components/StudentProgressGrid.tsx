import { Student } from '../App';
import StudentCard from './StudentCard';

type StudentProgressGridProps = {
  students: Student[];
  onOpenVault: (studentId: string) => void;
};

export default function StudentProgressGrid({ students, onOpenVault }: StudentProgressGridProps) {
  return (
    <div>
      <h2 className="text-xl text-white mb-4">Student Progress</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onOpenVault={() => onOpenVault(student.id)}
          />
        ))}
      </div>
    </div>
  );
}
