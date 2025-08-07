import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Eye, Clock, Check, X } from 'lucide-react';
import { AdminLayout } from '../components/admin/AdminLayout';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { vendorApplicationService } from '../services/vendorApplications';
import { VendorEnlistment } from '../types';

export const AdminVendorRequests: React.FC = () => {
  const [applications, setApplications] = useState<VendorEnlistment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [selectedApplication, setSelectedApplication] = useState<VendorEnlistment | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const data = await vendorApplicationService.getAllApplications();
      setApplications(data);
    } catch (error) {
      console.error('Failed to load applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusFilter = (status: 'all' | 'pending' | 'approved' | 'rejected') => {
    setSelectedStatus(status);
  };

  const handleViewApplication = (application: VendorEnlistment) => {
    setSelectedApplication(application);
    setShowModal(true);
  };

  const handleApprove = async (id: string) => {
    setActionLoading(id);
    try {
      await vendorApplicationService.updateApplicationStatus(id, 'approved', 'admin@ucsp.com', reviewNotes);
      await loadApplications();
      setShowModal(false);
      setReviewNotes('');
    } catch (error) {
      console.error('Failed to approve application:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id: string) => {
    setActionLoading(id);
    try {
      await vendorApplicationService.updateApplicationStatus(id, 'rejected', 'admin@ucsp.com', reviewNotes);
      await loadApplications();
      setShowModal(false);
      setReviewNotes('');
    } catch (error) {
      console.error('Failed to reject application:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const filteredApplications = applications.filter(app => {
    if (selectedStatus === 'all') return true;
    return app.status === selectedStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </span>
        );
      case 'approved':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            Approved
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Vendor Applications</h1>
          <p className="text-gray-600">
            Review and manage vendor applications for the platform.
          </p>
        </div>

        {/* Status Filter */}
        <div className="mb-6">
          <div className="flex space-x-2">
            {[ 
              { key: 'all', label: 'All', count: applications.length },
              { key: 'pending', label: 'Pending', count: applications.filter(a => a.status === 'pending').length },
              { key: 'approved', label: 'Approved', count: applications.filter(a => a.status === 'approved').length },
              { key: 'rejected', label: 'Rejected', count: applications.filter(a => a.status === 'rejected').length },
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => handleStatusFilter(key as 'all' | 'pending' | 'approved' | 'rejected')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedStatus === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>
        </div>

        {/* Applications List */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              {selectedStatus === 'all' ? 'All Applications' : `${selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)} Applications`}
            </h2>
          </div>
          
          {filteredApplications.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-gray-500">No applications found.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredApplications.map((application) => (
                <div key={application.id} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-medium text-gray-900">
                          {application.businessName}
                        </h3>
                        {getStatusBadge(application.status)}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {application.name} • {application.email} • {application.phone}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Category: {application.category} • Submitted: {formatDate(application.submittedAt)}
                      </p>
                      {application.reviewedAt && (
                        <p className="text-sm text-gray-500">
                          Reviewed: {formatDate(application.reviewedAt)} by {application.reviewedBy}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleViewApplication(application)}
                        className="p-2 text-gray-400 hover:text-gray-600"
                        title="View Details"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                      {application.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApprove(application.id)}
                            disabled={actionLoading === application.id}
                            className="p-2 text-green-600 hover:text-green-700 disabled:opacity-50"
                            title="Approve"
                          >
                            <Check className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => handleReject(application.id)}
                            disabled={actionLoading === application.id}
                            className="p-2 text-red-600 hover:text-red-700 disabled:opacity-50"
                            title="Reject"
                          >
                            <X className="h-5 w-5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Application Detail Modal */}
      {showModal && selectedApplication && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Application Details
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900">Business Information</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    <strong>Name:</strong> {selectedApplication.businessName}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Category:</strong> {selectedApplication.category}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Description:</strong> {selectedApplication.businessDescription}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Contact Information</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    <strong>Applicant:</strong> {selectedApplication.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Email:</strong> {selectedApplication.email}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Phone:</strong> {selectedApplication.phone}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Location</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    <strong>Address:</strong> {selectedApplication.address}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900">Status</h4>
                  <div className="mt-1">
                    {getStatusBadge(selectedApplication.status)}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    <strong>Submitted:</strong> {formatDate(selectedApplication.submittedAt)}
                  </p>
                  {selectedApplication.reviewedAt && (
                    <p className="text-sm text-gray-600">
                      <strong>Reviewed:</strong> {formatDate(selectedApplication.reviewedAt)} by {selectedApplication.reviewedBy}
                    </p>
                  )}
                  {selectedApplication.notes && (
                    <p className="text-sm text-gray-600">
                      <strong>Notes:</strong> {selectedApplication.notes}
                    </p>
                  )}
                </div>
                
                {selectedApplication.status === 'pending' && (
                  <div>
                    <h4 className="font-medium text-gray-900">Review Notes</h4>
                    <textarea
                      value={reviewNotes}
                      onChange={(e) => setReviewNotes(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                      placeholder="Add review notes (optional)..."
                    />
                  </div>
                )}
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                >
                  Close
                </button>
                {selectedApplication.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleApprove(selectedApplication.id)}
                      disabled={actionLoading === selectedApplication.id}
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                    >
                      {actionLoading === selectedApplication.id ? 'Processing...' : 'Approve'}
                    </button>
                    <button
                      onClick={() => handleReject(selectedApplication.id)}
                      disabled={actionLoading === selectedApplication.id}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
                    >
                      {actionLoading === selectedApplication.id ? 'Processing...' : 'Reject'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}; 