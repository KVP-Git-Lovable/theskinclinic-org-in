import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/enquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleEnquiry } = await import("@/lib/enquiry.server");
        return handleEnquiry(request);
      },
    },
  },
});
