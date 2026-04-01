import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import useDocumentTitle from "@/hooks/useDocumentTitle";

const PrivacyPolicyPage = () => {
  useDocumentTitle("Πολιτική Απορρήτου | Selekos Gouskou & Co");
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 sm:pt-36 md:pt-48">
        <section className="editorial-section">
          <div className="editorial-container">
            <p className="editorial-label">Νομικά</p>
            <h1 className="editorial-heading mb-12">Πολιτική Απορρήτου</h1>

            <div className="max-w-3xl flex flex-col gap-8">
              <p className="font-body text-xs text-muted-foreground">
                Τελευταία ενημέρωση: 24 Μαρτίου 2026
              </p>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  1. Υπεύθυνος Επεξεργασίας
                </h2>
                <p className="editorial-body">
                  Η δικηγορική εταιρεία Σελέκος Γκούσκου & Συνεργάτες («εμείς», «μας»),
                  με έδρα Σκουφά 5-7, Αθήνα, 10673, Αττική, Ελλάδα, είναι ο υπεύθυνος
                  επεξεργασίας των προσωπικών σας δεδομένων σύμφωνα με τον Γενικό Κανονισμό
                  Προστασίας Δεδομένων (ΕΕ) 2016/679 («GDPR») και τον Ν. 4624/2019.
                </p>
                <p className="editorial-body mt-2">
                  Email επικοινωνίας:{" "}
                  <a href="mailto:info@selekos-gouskou.gr" className="text-foreground underline">
                    info@selekos-gouskou.gr
                  </a>
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  2. Προσωπικά Δεδομένα που Συλλέγουμε
                </h2>
                <ul className="list-disc list-inside flex flex-col gap-2 ml-4">
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Δεδομένα ταυτοποίησης:</strong> ονοματεπώνυμο, επαγγελματική ιδιότητα
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Δεδομένα επικοινωνίας:</strong> email, τηλέφωνο, ταχυδρομική διεύθυνση
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Τεχνικά δεδομένα:</strong> διεύθυνση IP, τύπος browser, πληροφορίες συσκευής, cookies
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Δεδομένα χρήσης:</strong> σελίδες που επισκεφτήκατε, χρόνος παραμονής, μοτίβα πλοήγησης
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Δεδομένα φόρμας επικοινωνίας:</strong> ονοματεπώνυμο, email, τηλέφωνο, θέμα και μήνυμα
                    που υποβάλλετε μέσω της φόρμας επικοινωνίας μας
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  3. Νομική Βάση Επεξεργασίας
                </h2>
                <ul className="list-disc list-inside flex flex-col gap-2 ml-4">
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Συγκατάθεση</strong> (Άρθ. 6(1)(α)): Για μη απαραίτητα cookies,
                    ενσωματωμένο περιεχόμενο τρίτων (Google Maps) και επεξεργασία δεδομένων
                    φόρμας επικοινωνίας
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Συμβατική αναγκαιότητα</strong> (Άρθ. 6(1)(β)): Για την παροχή
                    νομικών υπηρεσιών που ζητήσατε
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Νομική υποχρέωση</strong> (Άρθ. 6(1)(γ)): Για τη συμμόρφωση με
                    εφαρμοστέους νόμους και κανονισμούς
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Έννομο συμφέρον</strong> (Άρθ. 6(1)(στ)): Για αναλυτικά στοιχεία
                    ιστοσελίδας και ασφάλεια
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  4. Πώς Χρησιμοποιούμε τα Δεδομένα σας
                </h2>
                <ul className="list-disc list-inside flex flex-col gap-2 ml-4">
                  <li className="font-body text-base text-muted-foreground">
                    Για να απαντήσουμε στα ερωτήματά σας και να παρέχουμε νομικές υπηρεσίες
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    Για να επεξεργαστούμε τα μηνύματα που υποβάλλονται μέσω της φόρμας
                    επικοινωνίας και να επικοινωνήσουμε μαζί σας
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    Για τη λειτουργία, συντήρηση και βελτίωση της ιστοσελίδας μας
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    Για τη συμμόρφωση με νομικές και κανονιστικές υποχρεώσεις
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    Για την προστασία των έννομων επιχειρηματικών μας συμφερόντων
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  5. Φόρμα Επικοινωνίας — Ειδική Ενημέρωση
                </h2>
                <p className="editorial-body">
                  Τα δεδομένα που υποβάλλετε μέσω της φόρμας επικοινωνίας (ονοματεπώνυμο,
                  email, τηλέφωνο, θέμα, μήνυμα) αποθηκεύονται σε ασφαλή βάση δεδομένων
                  αποκλειστικά για τον σκοπό επεξεργασίας και απάντησης στο αίτημά σας.
                  Η νομική βάση επεξεργασίας είναι η συγκατάθεσή σας (Άρθ. 6(1)(α) GDPR),
                  η οποία παρέχεται μέσω του checkbox αποδοχής πριν την υποβολή της φόρμας.
                </p>
                <p className="editorial-body mt-2">
                  Τα δεδομένα φόρμας επικοινωνίας διατηρούνται για 12 μήνες μετά την
                  υποβολή τους, εκτός εάν απαιτείται παράταση για νομικούς λόγους.
                  Μπορείτε να ζητήσετε τη διαγραφή τους ανά πάσα στιγμή.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  6. Κοινοποίηση & Μεταφορά Δεδομένων
                </h2>
                <p className="editorial-body">
                  Δεν πωλούμε τα προσωπικά σας δεδομένα. Ενδέχεται να μοιραστούμε δεδομένα
                  με αξιόπιστους παρόχους υπηρεσιών τρίτων που επεξεργάζονται δεδομένα
                  για λογαριασμό μας βάσει Συμφωνιών Επεξεργασίας Δεδομένων (DPA) σύμφωνα
                  με το Άρθρο 28 GDPR. Εάν τα δεδομένα μεταφερθούν εκτός ΕΟΧ, διασφαλίζουμε
                  κατάλληλες εγγυήσεις, όπως Τυποποιημένες Συμβατικές Ρήτρες (SCC).
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  7. Διατήρηση Δεδομένων
                </h2>
                <p className="editorial-body">
                  Διατηρούμε τα προσωπικά δεδομένα μόνο για όσο χρόνο είναι απαραίτητο
                  για την εκπλήρωση των σκοπών για τους οποίους συλλέχθηκαν, ή όπως
                  απαιτείται από τον νόμο. Τα δεδομένα πελατών που σχετίζονται με νομικές
                  υποθέσεις διατηρούνται σύμφωνα με τους κανονισμούς του Δικηγορικού
                  Συλλόγου και τις εφαρμοστέες παραγραφές.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  8. Τα Δικαιώματά σας βάσει GDPR
                </h2>
                <ul className="list-disc list-inside flex flex-col gap-2 ml-4">
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Πρόσβαση</strong> στα προσωπικά σας δεδομένα (Άρθ. 15)
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Διόρθωση</strong> ανακριβών δεδομένων (Άρθ. 16)
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Διαγραφή</strong> («δικαίωμα στη λήθη») (Άρθ. 17)
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Περιορισμός</strong> επεξεργασίας (Άρθ. 18)
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Φορητότητα δεδομένων</strong> (Άρθ. 20)
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Εναντίωση</strong> στην επεξεργασία (Άρθ. 21)
                  </li>
                  <li className="font-body text-base text-muted-foreground">
                    <strong>Ανάκληση συγκατάθεσης</strong> ανά πάσα στιγμή (Άρθ. 7(3))
                  </li>
                </ul>
                <p className="editorial-body mt-4">
                  Για να ασκήσετε τα δικαιώματά σας, επικοινωνήστε μαζί μας στο{" "}
                  <a href="mailto:info@selekos-gouskou.gr" className="text-foreground underline">
                    info@selekos-gouskou.gr
                  </a>
                  . Θα απαντήσουμε εντός 30 ημερών.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  9. Δικαίωμα Υποβολής Καταγγελίας
                </h2>
                <p className="editorial-body">
                  Έχετε το δικαίωμα να υποβάλετε καταγγελία στην Αρχή Προστασίας
                  Δεδομένων Προσωπικού Χαρακτήρα (ΑΠΔΠΧ):{" "}
                  <a
                    href="https://www.dpa.gr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline"
                  >
                    www.dpa.gr
                  </a>
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  10. Μέτρα Ασφαλείας
                </h2>
                <p className="editorial-body">
                  Εφαρμόζουμε κατάλληλα τεχνικά και οργανωτικά μέτρα για την προστασία
                  των προσωπικών σας δεδομένων από μη εξουσιοδοτημένη πρόσβαση, αλλοίωση,
                  αποκάλυψη ή καταστροφή, σύμφωνα με το Άρθρο 32 του GDPR.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  11. Υπηρεσίες Τρίτων
                </h2>
                <p className="editorial-body">
                  Η ιστοσελίδα μας χρησιμοποιεί Google Maps για την εμφάνιση της
                  τοποθεσίας μας. Το Google Maps φορτώνεται μόνο μετά την αποδοχή
                  cookies από εσάς. Η Google ενδέχεται να επεξεργάζεται τα δεδομένα
                  σας σύμφωνα με τη δική της{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline"
                  >
                    Πολιτική Απορρήτου
                  </a>
                  .
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl text-foreground mb-4">
                  12. Αλλαγές σε Αυτή την Πολιτική
                </h2>
                <p className="editorial-body">
                  Ενδέχεται να ενημερώνουμε περιοδικά αυτή την Πολιτική Απορρήτου.
                  Οι αλλαγές θα δημοσιεύονται σε αυτή τη σελίδα με ενημερωμένη
                  ημερομηνία αναθεώρησης. Σας ενθαρρύνουμε να ελέγχετε αυτή την
                  πολιτική τακτικά.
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

export default PrivacyPolicyPage;
