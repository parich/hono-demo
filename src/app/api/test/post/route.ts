// http://localhost:3000/api/test/post?userId=123&postId=456

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  const postId = searchParams.get("postId");

  return Response.json({
    userId,
    postId,
  });
}
