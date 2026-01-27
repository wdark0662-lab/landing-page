import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface CTAModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
}

export function CTAModal({ isOpen, onClose, title, description }: CTAModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-50"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#f26522] to-[#ec9169] p-6 relative">
                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-2xl font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-white pr-12">
                  {title}
                </h2>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <p className="text-[#7d7b79] mb-6 font-['Atkinson_Hyperlegible_Next_VF:Regular',sans-serif]">
                  {description}
                </p>
                
                {/* Contact Form */}
                <form className="space-y-4" onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you for your interest! We'll get back to you soon.");
                  onClose();
                }}>
                  <div>
                    <label className="block text-sm font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-[#151415] mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f26522] focus:border-transparent transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-[#151415] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f26522] focus:border-transparent transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] text-[#151415] mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f26522] focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-b from-[#ec9169] via-[#f26522] to-[#ce4d14] text-white px-6 py-3 rounded-lg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      Submit
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-6 py-3 border-2 border-gray-300 text-[#151415] rounded-lg font-['Atkinson_Hyperlegible_Next_VF:Medium',sans-serif] hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
