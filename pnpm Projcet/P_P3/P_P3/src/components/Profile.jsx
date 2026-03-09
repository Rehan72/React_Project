import { useId } from "react";

export default function Profile() {
  const id = useId(); // now _r_someid

  return (
    <div>
      <h2>Profile Screen</h2>

      <label htmlFor={id}>Name</label>
      <input id={id} placeholder="Enter name" />
    </div>
  );
}
