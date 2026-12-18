import { User } from "@/src/generated/prisma/browser";

export const DisplayUserName = ({ user }: { user?: User }) =>
  user && (
    <span className="capitalize">
      {" "}
      {user.prenom} {user.nom}
    </span>
  );
