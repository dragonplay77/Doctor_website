import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { Mail, Phone, User, Clock, Trash2 } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  phone: string;
  message: string;
  createdAt: any;
}

export default function AdminInbox() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Contact[];
      setContacts(docs);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="pt-24 bg-slate-50 min-h-screen">
      <section className="bg-white border-b border-slate-200 py-12 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900">Admin Inbox</h1>
            <p className="text-slate-500 font-light">View and manage incoming caregiver inquiries.</p>
          </div>
          <div className="bg-brand-light px-4 py-2 rounded-full border border-brand-primary/20">
            <span className="text-brand-primary font-bold text-sm">{contacts.length} Total Messages</span>
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary"></div>
            </div>
          ) : contacts.length === 0 ? (
            <div className="bg-white p-20 rounded-[3rem] text-center border border-slate-200">
               <Mail className="h-12 w-12 text-slate-300 mx-auto mb-4" />
               <h3 className="text-xl font-display font-semibold text-slate-900 mb-2">Your inbox is empty</h3>
               <p className="text-slate-500 font-light">New messages from the contact form will appear here.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {contacts.map((contact) => (
                <div key={contact.id} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                         <User className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-xl font-display font-bold text-slate-900">{contact.name}</h4>
                        <div className="flex items-center gap-2 text-brand-primary font-medium text-sm">
                          <Phone className="h-3 w-3" />
                          <a href={`tel:${contact.phone}`} className="hover:underline">{contact.phone}</a>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full">
                      <Clock className="h-3 w-3" />
                      <span>{contact.createdAt?.toDate()?.toLocaleString() || 'Just now'}</span>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 italic text-slate-700 leading-relaxed font-light">
                    "{contact.message}"
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
