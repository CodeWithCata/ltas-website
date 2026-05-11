interface TeacherCardProps {
  name: string;
  subject?: string;
  image?: string;
  bio?: string;
}

export default function TeacherCard({ name, subject, image, bio }: TeacherCardProps) {
  return (
    <div>
      {image && <img src={image} alt={name} />}
      <h3>{name}</h3>
      {subject && <p>{subject}</p>}
      {bio && <p>{bio}</p>}
    </div>
  );
}
