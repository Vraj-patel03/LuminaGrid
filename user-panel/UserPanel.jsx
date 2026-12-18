import PanelShell from "../shared-ui/PanelShell.jsx";

const navigation = [
  { id: "overview", label: "Overview" },
  { id: "profile", label: "Profile" },
  { id: "inquiries", label: "Inquiries" },
  { id: "quotations", label: "Quotations" },
  { id: "orders", label: "Orders" },
  { id: "service-requests", label: "Service requests" },
];

const summary = [
  { label: "Inquiries" },
  { label: "Quotations" },
  { label: "Orders" },
  { label: "Service requests" },
];

const modules = [
  { id: "profile", index: "01", label: "Profile", description: "Account details and contact preferences will appear here." },
  { id: "inquiries", index: "02", label: "Inquiries", description: "Review project questions and enquiry updates." },
  { id: "quotations", index: "03", label: "Quotations", description: "View quotation documents shared with your account." },
  { id: "orders", index: "04", label: "Orders", description: "Follow order information after a connected account is available." },
  { id: "service-requests", index: "05", label: "Service requests", description: "Access maintenance and service request updates." },
];

export default function UserPanel({ user, onSignOut, isSigningOut, signOutError }) {
  return (
    <PanelShell
      role="Customer"
      user={user}
      onSignOut={onSignOut}
      isSigningOut={isSigningOut}
      signOutError={signOutError}
      title="Your project workspace."
      description="A single place for customer conversations and project information."
      navigation={navigation}
      summary={summary}
      modules={modules}
    />
  );
}
