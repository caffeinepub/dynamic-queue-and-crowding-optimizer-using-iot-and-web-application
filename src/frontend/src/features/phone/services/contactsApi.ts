import { backendInterface, Contact } from '@/backend';

export async function populateSampleContacts(actor: backendInterface): Promise<Contact[]> {
  try {
    const contacts = await actor.populateSampleContacts();
    return contacts;
  } catch (error) {
    console.error('Error populating contacts:', error);
    throw error;
  }
}
