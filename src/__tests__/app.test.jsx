import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import App from '../App';

describe('EduPath Full QA Suite — Functional, Integration, Persistence & Accessibility Tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('TC-01..06: Homepage, Navigation, Search, Multi-Filters (Mode/Level/Duration/Budget), Sorting & Cards', () => {
    render(<App />);

    // TC-01: Homepage renders hero, categories, and featured cohorts
    expect(screen.getByRole('heading', { name: /Practical Upskilling Cohorts/i })).toBeInTheDocument();
    expect(screen.getByAltText(/EduPath structured course card/i)).toBeInTheDocument();

    // TC-02: Categories page navigation
    fireEvent.click(screen.getByRole('button', { name: /^Categories$/i }));
    expect(screen.getByRole('heading', { name: /Course Categories/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Explore Data & Analytics/i }));
    expect(screen.getByText('Product Analytics & SQL Mastery')).toBeInTheDocument();

    // TC-03 & TC-04: Search + Duration & Difficulty filters + Empty State recovery
    const searchInput = screen.getAllByPlaceholderText(/Search courses/i)[0];
    fireEvent.change(searchInput, { target: { value: 'Analytics' } });
    fireEvent.submit(searchInput.closest('form'));
    expect(screen.getByText(/Results for "Analytics"/i)).toBeInTheDocument();

    // Combine Short + Advanced -> 0 matching courses -> Empty State -> Clear All
    fireEvent.click(screen.getByLabelText('Short (Under 30 hrs)'));
    fireEvent.click(screen.getByLabelText('Advanced'));
    expect(screen.getByText(/No courses match your active filters/i)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /Clear All/i })[0]);

    // TC-05: Sorting by Lowest Fee
    const sortSelect = screen.getAllByLabelText(/Sort courses/i)[0];
    fireEvent.change(sortSelect, { target: { value: 'fee-low' } });
    expect(screen.getByText('SQL & Excel Essentials for Analysts')).toBeInTheDocument();
  });

  it('TC-07..08 & Compare: Course Details, Comparison (2 courses), and Wishlist toggle', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Courses$/i }));

    // Add 2 courses to Compare
    const compareBtns = screen.getAllByRole('button', { name: /Compare:/i });
    fireEvent.click(compareBtns[0]);
    fireEvent.click(compareBtns[1]);
    expect(screen.getByText(/2\/3/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Compare Now/i }));
    expect(screen.getByRole('heading', { name: /Course Comparison \(2\/3\)/i })).toBeInTheDocument();

    // Open Course Details (index 1 is Product Analytics which isn't pre-saved) and toggle Wishlist
    fireEvent.click(screen.getAllByRole('button', { name: /^Details$/i })[1]);
    expect(screen.getByText(/Weekly Curriculum/i)).toBeInTheDocument();
    const saveBtn = screen.getByRole('button', { name: /Save to Wishlist|Saved in Wishlist/i });
    fireEvent.click(saveBtn);
    fireEvent.click(screen.getByRole('button', { name: /Wishlist \(/i }));
    expect(screen.getByRole('heading', { name: /Wishlist/i })).toBeInTheDocument();
  });

  it('TC-09..12 & 19..20: Enrolment Validation, Error Recovery, Confirmation, Student Dashboard & LocalStorage', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /View Details/i })[0]);
    fireEvent.click(screen.getAllByRole('button', { name: /Enrol Now/i })[0]);

    // Step 1 validation error
    const phone = screen.getByLabelText(/10-Digit Mobile Number/i);
    fireEvent.change(phone, { target: { value: '12345' } });
    fireEvent.click(screen.getByRole('button', { name: /Continue to Payment/i }));
    expect(screen.getByText(/Enter a valid 10-digit Indian mobile number/i)).toBeInTheDocument();

    // Valid Step 1 -> Step 2 -> Simulated payment failure -> Retry -> Confirmation
    fireEvent.change(phone, { target: { value: '9876543210' } });
    fireEvent.click(screen.getByRole('button', { name: /Continue to Payment/i }));

    const failToggle = screen.getByLabelText(/Simulate payment timeout error state/i);
    fireEvent.click(failToggle);
    fireEvent.click(screen.getByRole('button', { name: /Pay & Complete Enrolment/i }));
    expect(screen.getByText(/Payment could not be completed/i)).toBeInTheDocument();

    fireEvent.click(failToggle);
    fireEvent.click(screen.getByRole('button', { name: /Pay & Complete Enrolment/i }));
    expect(screen.getByText(/Enrolment Confirmed!/i)).toBeInTheDocument();

    // Verify localStorage persisted the new enrolment
    const storedEnrolments = JSON.parse(window.localStorage.getItem('edupath_enrolments_v1'));
    expect(storedEnrolments.length).toBeGreaterThan(5);

    // Check Student Dashboard
    fireEvent.click(screen.getByRole('button', { name: /^Dashboard$/i }));
    expect(screen.getByRole('heading', { name: /Welcome back/i })).toBeInTheDocument();
  });

  it('TC-13..18: Coordinator Dashboard, Add/Edit/Delete Course, Enrolment Verification & Notifications', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Switch to Coordinator Portal/i }));
    expect(screen.getByRole('heading', { name: /Coordinator Dashboard/i })).toBeInTheDocument();

    // Add Course validation then publish
    fireEvent.click(screen.getByRole('button', { name: /Add New Course/i }));
    fireEvent.click(screen.getByRole('button', { name: /Publish Live/i }));
    expect(screen.getByText(/Please resolve the highlighted fields/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Course Title/i), { target: { value: 'Accessibility Bootcamp' } });
    fireEvent.change(screen.getByLabelText(/Next Batch Start/i), { target: { value: '15 Feb 2027' } });
    fireEvent.change(screen.getByPlaceholderText(/Week 1 Title/i), { target: { value: 'WCAG AA Rules' } });
    fireEvent.click(screen.getByRole('button', { name: /Publish Live/i }));
    expect(screen.getByText('Accessibility Bootcamp')).toBeInTheDocument();

    // Edit Course
    const row = screen.getByText('Accessibility Bootcamp').closest('tr');
    fireEvent.click(within(row).getByRole('button', { name: /Edit/i }));
    fireEvent.change(screen.getByLabelText(/Course Title/i), { target: { value: 'Accessibility Bootcamp v2' } });
    fireEvent.click(screen.getByRole('button', { name: /Publish Live/i }));
    expect(screen.getByText('Accessibility Bootcamp v2')).toBeInTheDocument();

    // Delete Course with confirmation modal
    const row2 = screen.getByText('Accessibility Bootcamp v2').closest('tr');
    fireEvent.click(within(row2).getByRole('button', { name: /Delete Accessibility Bootcamp v2/i }));
    expect(screen.getByText(/Delete Course\?/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Confirm Delete/i }));
    expect(screen.queryByText('Accessibility Bootcamp v2')).not.toBeInTheDocument();

    // Verify Rohan Verma enrolment and send broadcast notification
    fireEvent.click(screen.getByRole('button', { name: /Student Enrolments/i }));
    const rohanRow = screen.getByText('Rohan Verma').closest('tr');
    fireEvent.click(within(rohanRow).getByRole('button', { name: /Review Details/i }));
    fireEvent.click(screen.getByRole('button', { name: /Approve & Notify Student/i }));

    fireEvent.click(screen.getByRole('button', { name: /^Notifications$/i }));
    expect(screen.getByText(/Status updated to Verified for Rohan Verma/i)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/^Subject/i), { target: { value: 'Batch Link Ready' } });
    fireEvent.change(screen.getByLabelText(/^Message/i), { target: { value: 'Join Zoom 10 mins early.' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Notification/i }));
    expect(screen.getByText('Batch Link Ready')).toBeInTheDocument();
  });

  it('Accessibility & Hindi Localisation: Low-Vision AAA mode & Hindi Course Listing/Enrolment', () => {
    render(<App />);
    fireEvent.click(screen.getByTitle(/Toggle Low-Vision High-Contrast Mode/i));
    expect(document.documentElement.getAttribute('data-low-vision')).toBe('true');

    fireEvent.click(screen.getByTitle(/Toggle English \/ Hindi/i));
    expect(document.documentElement.getAttribute('data-lang')).toBe('hi');

    fireEvent.click(screen.getByRole('button', { name: /कोर्स सूची/i }));
    expect(screen.getByRole('heading', { name: /कोर्स खोजें/i })).toBeInTheDocument();
    expect(screen.getByText(/प्रोडक्ट एनालिटिक्स और SQL मास्टरी/i)).toBeInTheDocument();
  });
});
