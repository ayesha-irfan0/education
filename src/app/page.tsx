import Image from "next/image";

export default function HomePage() {
  return (
    <div className="container py-16">
      <h1 className="text-4xl font-bold text-center mb-12">
        Learn. Grow. Succeed. 🎓
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/coding.jpg"
            alt="Coding"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl">Coding Bootcamps</h3>
          <p className="text-gray-600">Hands-on learning for web & app dev.</p>
        </div>

        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/classroom.jpg"
            alt="Classroom"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl">Interactive Classes</h3>
          <p className="text-gray-600">Learn with expert teachers in real time.</p>
        </div>

        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/graduation.jpg"
            alt="Graduation"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl">Career Growth</h3>
          <p className="text-gray-600">Certificates that boost your career.</p>
        </div>
      </div>
    </div>
  );
}
