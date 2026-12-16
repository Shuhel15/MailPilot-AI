
import { Suspense } from "react";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AgentWorkspace from "@/components/agent/AgentWorkspace";
import Loading from "@/components/layout/loading";

async function AgentPageContent() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const gmailConnection = await prisma.gmailConnection.findFirst({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      email: true,
    },
  });

  return (
    <AgentWorkspace
      user={{
        name: session.user.name ?? "User",
        email: session.user.email ?? "",
        image: session.user.image ?? null,
      }}
      connectedGmail={gmailConnection?.email ?? null}
    />
  );
}

export default function AgentPage() {
  return (
    <Suspense
      fallback={
        <Loading/>
      }
    >
      <AgentPageContent />
    </Suspense>
  );
}
