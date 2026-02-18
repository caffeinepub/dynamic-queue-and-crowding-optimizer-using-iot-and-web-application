import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ContactList } from './components/ContactList';
import { useContacts } from './hooks/useContacts';
import { Loader2, Users } from 'lucide-react';
import { toast } from 'sonner';

export function PhonePage() {
  const { contacts, isLoading, importContacts, isImporting } = useContacts();

  const handleImportContacts = async () => {
    try {
      await importContacts();
      toast.success('Contacts imported successfully!', {
        description: `${contacts?.length || 0} contacts are now available.`,
      });
    } catch (error) {
      toast.error('Failed to import contacts', {
        description: 'Please try again.',
      });
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Phone Contacts</h1>
            <p className="text-slate-600 mt-1">Manage your contact list</p>
          </div>
          <Button
            onClick={handleImportContacts}
            disabled={isImporting}
            size="lg"
            className="gap-2"
          >
            {isImporting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Importing...
              </>
            ) : (
              <>
                <Users className="h-5 w-5" />
                Import Contacts
              </>
            )}
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Contact List</CardTitle>
            <CardDescription>
              {contacts && contacts.length > 0
                ? `${contacts.length} contact${contacts.length !== 1 ? 's' : ''} available`
                : 'No contacts yet. Click "Import Contacts" to add sample contacts.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : contacts && contacts.length > 0 ? (
              <ContactList contacts={contacts} />
            ) : (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">No contacts to display</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
