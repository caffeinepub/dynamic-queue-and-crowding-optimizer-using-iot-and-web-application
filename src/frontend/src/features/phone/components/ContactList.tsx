import { Contact } from '@/backend';
import { ContactCard } from './ContactCard';

interface ContactListProps {
  contacts: Contact[];
}

export function ContactList({ contacts }: ContactListProps) {
  // Sort contacts: favorites first, then alphabetically by name
  const sortedContacts = [...contacts].sort((a, b) => {
    if (a.isFavorite && !b.isFavorite) return -1;
    if (!a.isFavorite && b.isFavorite) return 1;
    return a.fullName.localeCompare(b.fullName);
  });

  return (
    <div className="space-y-3">
      {sortedContacts.map((contact, index) => (
        <ContactCard key={`${contact.phoneNumber}-${index}`} contact={contact} />
      ))}
    </div>
  );
}
