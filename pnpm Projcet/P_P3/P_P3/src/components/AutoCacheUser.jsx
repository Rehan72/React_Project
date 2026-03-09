// This file should be an RSC if you use Next.js / React Server export
import { cache, cacheSignal } from "react";

export const getUser = cache(async () => {
  const signal = cacheSignal();

  const res = await fetch("https://jsonplaceholder.typicode.com/users/1", {
    signal,
  });

  return res.json();
});

export default async function AutoCacheUser() {
  const user = await getUser();

  return (
    <div>
      <strong>Name:</strong> {user.name}
      <br />
      <strong>Email:</strong> {user.email}
    </div>
  );
}
