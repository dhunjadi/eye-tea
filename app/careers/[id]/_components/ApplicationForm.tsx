"use client";

import { Upload } from "lucide-react";
import React, { useState } from "react";

const ApplicationForm = () => {
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <div className="lg:col-span-1">
      <div className="sticky top-24 bg-white rounded-xl shadow-lg p-6 border border-gray-300">
        <h2 className="text-2xl font-bold mb-6">Apply Now</h2>
        <form className="space-y-4">
          <div>
            <label className="block mb-2 text-sm">Full Name *</label>
            <input
              type="text"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">Email *</label>
            <input
              type="email"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">Phone</label>
            <input
              type="tel"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="+385 (1) 123-4567"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">LinkedIn Profile</label>
            <input
              type="url"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="https://linkedin.com/in/johndoe"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">Portfolio/Website</label>
            <input
              type="url"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="https://johndoe.com"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">Resume/CV *</label>
            <div className="relative">
              <input
                type="file"
                required
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx"
                className="hidden"
                id="resume-upload"
              />
              <label
                htmlFor="resume-upload"
                className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary cursor-pointer transition-colors"
              >
                <Upload className="w-5 h-5 mr-2 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {fileName || "Upload Resume (PDF, DOC)"}
                </span>
              </label>
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm">Cover Letter</label>
            <textarea
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Tell us why you're a great fit for this role..."
            ></textarea>
          </div>

          <div>
            <label className="block mb-2 text-sm">
              How did you hear about us?
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">Select an option</option>
              <option value="linkedin">LinkedIn</option>
              <option value="indeed">Indeed</option>
              <option value="referral">Employee Referral</option>
              <option value="website">Company Website</option>
              <option value="other">Other</option>
            </select>
          </div>

          <button className="w-full bg-linear-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow">
            Submit Application
          </button>

          <p className="text-xs text-muted-foreground text-center">
            By submitting this form, you agree to our privacy policy and terms
            of service.
          </p>
        </form>
      </div>
    </div>
  );
};

export default ApplicationForm;
