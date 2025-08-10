// file: src/app/api/test/users/[userId]/route.ts
// http://localhost:3000/api/test/users/123
export function GET(req: Request, { params }: { params: { userId: string } }) {
  return Response.json({ message: "Hello", userId: params.userId });
}
