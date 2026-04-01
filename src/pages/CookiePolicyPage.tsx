import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import useDocumentTitle from "@/hooks/useDocumentTitle";

const CookiePolicyPage = () => {
  useDocumentTitle("Πολιτική Cookies | Selekos Gouskou & Co");
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 sm:pt-36 md:pt-48">
        <section className="editorial-section">
          <div className="editorial-container">
            <p className="editorial-label">Νομικά</p>
            <h1 className="editorial-heading mb-12">Πολιτική Cookies</h1>

            <div className="max-w-3xl flex flex-col gap-8">
              <p className="font-body text-xs text-muted-foreground">
                Τελευταία ενημέρωση: 24 Μαρτίου 2026
              </p>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  1. Τι Είναι τα Cookies
                </h2>
                <p className="editorial-body">
                  Τα cookies είναι μικρά αρχεία κειμένου που αποθηκεύονται στη
                  συσκευή σας όταν επισκέπτεστε μια ιστοσελίδα. Βοηθούν την ιστοσελίδα
                  να θυμάται τις προτιμήσεις σας και να κατανοεί πώς αλληλεπιδράτε
                  μαζί της. Η παρούσα Πολιτική Cookies εξηγεί πώς η Σελέκος Γκούσκου
                  & Συνεργάτες χρησιμοποιεί cookies σύμφωνα με τον GDPR (ΕΕ) 2016/679,
                  την Οδηγία ePrivacy 2002/58/ΕΚ και τον Ν. 4624/2019.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  2. Τύποι Cookies που Χρησιμοποιούμε
                </h2>
                <h3 className="font-heading text-xl text-foreground mb-2">
                  2.1 Απολύτως Απαραίτητα Cookies
                </h3>
                <p className="editorial-body mb-4">
                  Αυτά τα cookies είναι απαραίτητα για τη σωστή λειτουργία της
                  ιστοσελίδας. Ενεργοποιούν βασικές λειτουργίες όπως η πλοήγηση.
                  Δεν απαιτούν συγκατάθεση σύμφωνα με τον GDPR.
                </p>

                <div className="overflow-x-auto mb-6">
                  <table className="w-full text-sm border border-border">
                    <thead>
                      <tr className="bg-muted">
                        <th className="text-left p-3 font-body font-semibold text-foreground border-b border-border">Cookie</th>
                        <th className="text-left p-3 font-body font-semibold text-foreground border-b border-border">Σκοπός</th>
                        <th className="text-left p-3 font-body font-semibold text-foreground border-b border-border">Διάρκεια</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-3 font-body text-muted-foreground border-b border-border">cookie-consent</td>
                        <td className="p-3 font-body text-muted-foreground border-b border-border">Αποθηκεύει την επιλογή σας σχετικά με τα cookies</td>
                        <td className="p-3 font-body text-muted-foreground border-b border-border">Μόνιμο (localStorage)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 className="font-heading text-xl text-foreground mb-2">
                  2.2 Cookies Τρίτων — Google Maps
                </h3>
                <p className="editorial-body mb-4">
                  Η ιστοσελίδα μας ενσωματώνει χάρτη Google Maps στη σελίδα
                  επικοινωνίας. Ο χάρτης φορτώνεται <strong>μόνο μετά την αποδοχή
                  cookies</strong> από εσάς. Η Google ενδέχεται να τοποθετεί τα
                  δικά της cookies. Για λεπτομέρειες, δείτε την{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline"
                  >
                    Πολιτική Απορρήτου της Google
                  </a>
                  .
                </p>

                <h3 className="font-heading text-xl text-foreground mb-2">
                  2.3 Cookies Ανάλυσης
                </h3>
                <p className="editorial-body">
                  Αυτά τα cookies μας βοηθούν να κατανοήσουμε πώς οι επισκέπτες
                  αλληλεπιδρούν με την ιστοσελίδα μας. Τοποθετούνται μόνο με τη
                  ρητή συγκατάθεσή σας.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  3. Συγκατάθεση Cookies
                </h2>
                <p className="editorial-body">
                  Σύμφωνα με τον GDPR και την Οδηγία ePrivacy, ζητάμε τη συγκατάθεσή
                  σας πριν τοποθετήσουμε μη απαραίτητα cookies. Μπορείτε να
                  διαχειριστείτε τις προτιμήσεις σας ανά πάσα στιγμή μέσω του banner
                  cookies ή προσαρμόζοντας τις ρυθμίσεις του browser σας. Η συγκατάθεση
                  παρέχεται ελεύθερα, είναι ειδική, ενημερωμένη και σαφής, σύμφωνα
                  με το Άρθρο 7 του GDPR. Μπορείτε να ανακαλέσετε τη συγκατάθεσή
                  σας ανά πάσα στιγμή.
                </p>
                <p className="editorial-body mt-3">
                  Για να επαναφέρετε τις προτιμήσεις cookies σας, μπορείτε να
                  διαγράψετε τα δεδομένα ιστοσελίδας από τις ρυθμίσεις του browser
                  σας ή να κάνετε ανανέωση σελίδας αφού διαγράψετε τα cookies.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  4. Διαχείριση Cookies
                </h2>
                <p className="editorial-body">
                  Μπορείτε να ελέγχετε και να διαγράφετε τα cookies μέσω των ρυθμίσεων
                  του browser σας. Σημειώστε ότι η απενεργοποίηση ορισμένων cookies
                  μπορεί να επηρεάσει τη λειτουργικότητα αυτής της ιστοσελίδας
                  (π.χ. ο χάρτης δεν θα εμφανίζεται).
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  5. Διατήρηση Δεδομένων Cookies
                </h2>
                <p className="editorial-body">
                  Τα δεδομένα cookies διατηρούνται μόνο για τη διάρκεια που είναι
                  απαραίτητη. Τα session cookies διαγράφονται όταν κλείσετε τον
                  browser. Τα μόνιμα cookies έχουν ποικίλες ημερομηνίες λήξης,
                  συνήθως όχι μεγαλύτερες από 12 μήνες.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  6. Τα Δικαιώματά σας
                </h2>
                <p className="editorial-body">
                  Σύμφωνα με τον GDPR, έχετε δικαίωμα πρόσβασης, διόρθωσης, διαγραφής
                  ή περιορισμού επεξεργασίας των προσωπικών δεδομένων που συλλέγονται
                  μέσω cookies. Για πλήρεις λεπτομέρειες, δείτε την{" "}
                  <Link to="/privacy-policy" className="text-foreground underline">
                    Πολιτική Απορρήτου
                  </Link>
                  .
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  7. Αλλαγές σε Αυτή την Πολιτική
                </h2>
                <p className="editorial-body">
                  Ενδέχεται να ενημερώνουμε αυτή την Πολιτική Cookies κατά καιρούς.
                  Οι αλλαγές θα δημοσιεύονται σε αυτή τη σελίδα με αναθεωρημένη
                  ημερομηνία. Σας συνιστούμε να ελέγχετε αυτή την πολιτική περιοδικά.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  8. Επικοινωνία
                </h2>
                <p className="editorial-body">
                  Για ερωτήσεις σχετικά με τη χρήση cookies, επικοινωνήστε μαζί μας στο{" "}
                  <a href="mailto:info@selekos-gouskou.gr" className="text-foreground underline">
                    info@selekos-gouskou.gr
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="mt-16">
              <Link to="/" className="editorial-link">
                <span>←</span> Επιστροφή στην αρχική σελίδα
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CookiePolicyPage;
