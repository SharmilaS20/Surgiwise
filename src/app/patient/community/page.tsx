'use client';

import React, { useState, useMemo } from 'react';
import { useSurgiWise } from '@/context/surgiwise-context';
import { CommunityCategory } from '@/types/surgiwise';
import {
  MessageSquare,
  ThumbsUp,
  Heart,
  PartyPopper,
  ShieldCheck,
  Plus,
  Search,
  Flag,
  Send,
  AlertTriangle,
  X,
  BookOpen
} from 'lucide-react';

const categoryConfig: Record<CommunityCategory, { label: string; color: string }> = {
  recovery_stories: {
    label: 'Recovery Stories',
    color: 'bg-emerald-50 text-emerald-800 border-emerald-200'
  },
  exercise_rehab: {
    label: 'Exercise & Rehab',
    color: 'bg-teal-50 text-teal-800 border-teal-200'
  },
  nutrition_healing: {
    label: 'Nutrition & Healing',
    color: 'bg-amber-50 text-amber-800 border-amber-200'
  },
  emotional_support: {
    label: 'Emotional Support',
    color: 'bg-purple-50 text-purple-800 border-purple-200'
  },
  general_questions: {
    label: 'General Questions',
    color: 'bg-blue-50 text-blue-800 border-blue-200'
  }
};

export default function PatientCommunityPage() {
  const {
    activePatient,
    communityPosts,
    addCommunityPost,
    addCommunityComment,
    togglePostReaction,
    reportCommunityPost,
    reportCommunityComment,
    showToast
  } = useSurgiWise();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isGuidelinesModalOpen, setIsGuidelinesModalOpen] = useState(false);
  const [reportingPostId, setReportingPostId] = useState<string | null>(null);
  const [reportingCommentTarget, setReportingCommentTarget] = useState<{ postId: string; commentId: string } | null>(null);
  const [reportReason, setReportReason] = useState('Medical Misinformation');

  // New Post Form
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postCategory, setPostCategory] = useState<CommunityCategory>('recovery_stories');
  const [postIsAnonymous, setPostIsAnonymous] = useState(false);
  const [agreedGuidelines, setAgreedGuidelines] = useState(true);

  // Comment input per post
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [commentIsAnonymous, setCommentIsAnonymous] = useState<Record<string, boolean>>({});

  const filteredPosts = useMemo(() => {
    return communityPosts.filter(post => {
      const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [communityPosts, selectedCategory, searchQuery]);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postContent.trim()) {
      showToast('Validation Error', 'Please fill in both a title and post content.', 'error');
      return;
    }
    if (!agreedGuidelines) {
      showToast('Action Required', 'You must agree to the Community Safety Guidelines.', 'error');
      return;
    }

    addCommunityPost(postTitle.trim(), postContent.trim(), postCategory, postIsAnonymous);
    setIsCreateModalOpen(false);
    setPostTitle('');
    setPostContent('');
  };

  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId]?.trim();
    if (!text) return;

    const isAnon = !!commentIsAnonymous[postId];
    addCommunityComment(postId, text, isAnon);
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  const handleConfirmReport = () => {
    if (reportingPostId) {
      reportCommunityPost(reportingPostId, reportReason);
      setReportingPostId(null);
    } else if (reportingCommentTarget) {
      reportCommunityComment(reportingCommentTarget.postId, reportingCommentTarget.commentId, reportReason);
      setReportingCommentTarget(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header and Hero */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
              Moderated Recovery Community
            </span>
            <span className="text-xs text-slate-400">Peer Support & Clinician Insights</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
            Patient Recovery Circle
          </h1>
          <p className="text-sm text-slate-500">
            Connect with fellow surgical patients, celebrate recovery milestones, and read verified clinician answers.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => setIsGuidelinesModalOpen(true)}
            className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <BookOpen className="w-4 h-4 text-slate-500" /> Guidelines
          </button>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" /> Share Post
          </button>
        </div>
      </div>

      {/* CRITICAL MEDICAL DISCLAIMER BANNER */}
      <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-start gap-3.5 shadow-xs">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 leading-relaxed">
          <strong className="font-bold text-amber-950">Important Medical Safety Disclaimer: </strong>
          This community forum is intended solely for mutual emotional encouragement and peer experience sharing.
          Discussions here <strong>do NOT constitute medical advice</strong>. Always follow the specific discharge protocols,
          medication schedules, and physical therapy prescriptions provided by your treating surgical team. If you experience acute
          fever (&gt;38°C), sudden shortness of breath, severe pain, or bleeding, contact your surgeon or call emergency services immediately.
        </div>
      </div>

      {/* Search and Category Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search discussions by keyword, symptom, or topic (e.g. ice, walking, stairs)..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white text-slate-800 placeholder-slate-400"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-teal-700 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            All Topics ({communityPosts.length})
          </button>
          {Object.entries(categoryConfig).map(([catKey, { label }]) => {
            const count = communityPosts.filter(p => p.category === catKey).length;
            return (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey)}
                className={`px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === catKey
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Posts Stream */}
      <div className="space-y-5">
        {filteredPosts.map(post => {
          const catInfo = categoryConfig[post.category] || categoryConfig.recovery_stories;
          return (
            <div
              key={post.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Post Author Bar */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                      post.isVerifiedClinician
                        ? 'bg-teal-100 text-teal-800 border-2 border-teal-300'
                        : post.isAnonymous
                        ? 'bg-slate-200 text-slate-600'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {post.isAnonymous ? '?' : post.authorName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-slate-900 text-sm">{post.authorName}</span>
                      {post.isVerifiedClinician && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                          <ShieldCheck className="w-3 h-3 text-teal-600" />
                          {post.clinicianTitle || 'Verified Clinician'}
                        </span>
                      )}
                      {post.isAnonymous && (
                        <span className="text-[11px] text-slate-400 italic">Posted Anonymously</span>
                      )}
                    </div>
                    <span className="text-xs text-slate-400">{post.timeAgo}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${catInfo.color}`}>
                    {catInfo.label}
                  </span>
                  <button
                    onClick={() => setReportingPostId(post.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Report Post"
                  >
                    <Flag className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Post Title & Content */}
              <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-2">{post.title}</h2>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line mb-4">{post.content}</p>

              {/* Reaction Buttons */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => togglePostReaction(post.id, 'helpful')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                      post.userReactions?.helpful
                        ? 'bg-teal-50 text-teal-700 border border-teal-200'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" /> Helpful ({post.reactions?.helpful || 0})
                  </button>

                  <button
                    onClick={() => togglePostReaction(post.id, 'supportive')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                      post.userReactions?.supportive
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5" /> Support ({post.reactions?.supportive || 0})
                  </button>

                  <button
                    onClick={() => togglePostReaction(post.id, 'celebrate')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                      post.userReactions?.celebrate
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <PartyPopper className="w-3.5 h-3.5" /> Celebrate ({post.reactions?.celebrate || 0})
                  </button>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                  <MessageSquare className="w-4 h-4 text-slate-400" />
                  {post.comments?.length || 0} {(post.comments?.length || 0) === 1 ? 'Reply' : 'Replies'}
                </div>
              </div>

              {/* Comment Thread */}
              <div className="mt-4 pt-3 border-t border-slate-100 space-y-3">
                {post.comments?.map(comment => (
                  <div
                    key={comment.id}
                    className="p-3 rounded-xl bg-slate-50/80 border border-slate-100 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{comment.authorName}</span>
                        {comment.isVerifiedClinician && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 flex items-center gap-1">
                            <ShieldCheck className="w-2.5 h-2.5" /> {comment.clinicianTitle}
                          </span>
                        )}
                        <span className="text-[11px] text-slate-400">• {comment.timeAgo}</span>
                      </div>
                      <button
                        onClick={() => setReportingCommentTarget({ postId: post.id, commentId: comment.id })}
                        className="text-slate-400 hover:text-rose-500"
                        title="Report comment"
                      >
                        <Flag className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-slate-700 leading-relaxed">{comment.content}</p>
                  </div>
                ))}

                {/* Add Comment Input Form */}
                <div className="mt-3 flex flex-col sm:flex-row gap-2">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="Add an encouraging word or recovery insight..."
                      value={commentInputs[post.id] || ''}
                      onChange={e =>
                        setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))
                      }
                      onKeyDown={e => {
                        if (e.key === 'Enter') handleAddComment(post.id);
                      }}
                      className="w-full pl-3 pr-24 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 bg-white"
                    />
                    <label className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[11px] text-slate-500 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!commentIsAnonymous[post.id]}
                        onChange={e =>
                          setCommentIsAnonymous(prev => ({ ...prev, [post.id]: e.target.checked }))
                        }
                        className="w-3 h-3 rounded text-teal-600"
                      />
                      Anon
                    </label>
                  </div>
                  <button
                    onClick={() => handleAddComment(post.id)}
                    className="px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" /> Reply
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Post Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base font-bold text-slate-900">Share with Recovery Community</h3>
                <p className="text-xs text-slate-500">Post encouraging experiences or ask peer recovery questions</p>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Post Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Day 5 Milestone: Walked the hallway without hesitation!"
                  value={postTitle}
                  onChange={e => setPostTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Category *</label>
                <select
                  value={postCategory}
                  onChange={e => setPostCategory(e.target.value as CommunityCategory)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 bg-white"
                >
                  {Object.entries(categoryConfig).map(([key, { label }]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Message Content *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share your experience, non-medical comfort tips, or celebration..."
                  value={postContent}
                  onChange={e => setPostContent(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800"
                ></textarea>
              </div>

              {/* Anonymous Alias Checkbox */}
              <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={postIsAnonymous}
                  onChange={e => setPostIsAnonymous(e.target.checked)}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                />
                <div>
                  <span className="font-semibold text-slate-800 block">Post with Anonymous Alias</span>
                  <span className="text-[11px] text-slate-500">
                    Your name ({activePatient?.name}) will be hidden and displayed as &quot;Anonymous Patient&quot;.
                  </span>
                </div>
              </label>

              {/* Guidelines Agreement */}
              <label className="flex items-start gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedGuidelines}
                  onChange={e => setAgreedGuidelines(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded text-teal-600 focus:ring-teal-500"
                />
                <span className="text-slate-600 text-[11px] leading-relaxed">
                  I understand this is a peer support forum and <strong>not medical advice</strong>. I will not post private
                  medical identifiers, prescriptions, or advice conflicting with physician guidelines.
                </span>
              </label>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl text-xs font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold hover:bg-teal-700 flex items-center gap-1.5 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Guidelines Modal */}
      {isGuidelinesModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-600" />
                <h3 className="text-base font-bold text-slate-900">Community Safety Guidelines</h3>
              </div>
              <button
                onClick={() => setIsGuidelinesModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-700 leading-relaxed">
              <div className="p-3 bg-teal-50 border border-teal-100 rounded-xl">
                <strong className="text-teal-950 font-bold block mb-1">1. Respect Treating Physician Instructions</strong>
                Every surgical procedure and individual healing curve is unique. Never recommend alterations to medications, wound dressings, or activity levels to other patients.
              </div>

              <div>
                <strong className="text-slate-900 font-bold block mb-1">2. Zero Tolerance for Misinformation</strong>
                Claims regarding unapproved remedies or dangerous physical therapy shortcuts are actively removed by clinical moderators.
              </div>

              <div>
                <strong className="text-slate-900 font-bold block mb-1">3. Privacy &amp; Anonymity Protection</strong>
                Do not share personal phone numbers, addresses, lab report screenshots with identifiable patient names, or MRNs in public posts.
              </div>

              <div>
                <strong className="text-slate-900 font-bold block mb-1">4. Verified Clinician Badges</strong>
                Comments with a green verified badge represent credentialed surgeons, physical therapists, and clinical nurse specialists at your hospital network.
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                onClick={() => setIsGuidelinesModalOpen(false)}
                className="px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold hover:bg-teal-700"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {(reportingPostId || reportingCommentTarget) && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Flag className="w-4 h-4 text-rose-600" />
                <h3 className="text-sm font-bold text-slate-900">Report Content</h3>
              </div>
              <button
                onClick={() => {
                  setReportingPostId(null);
                  setReportingCommentTarget(null);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 text-xs">
              <p className="text-slate-600">Please select why you are reporting this content to the hospital moderators:</p>
              <select
                value={reportReason}
                onChange={e => setReportReason(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white text-slate-800"
              >
                <option value="Medical Misinformation">Medical Misinformation / Dangerous Advice</option>
                <option value="Inappropriate / Disrespectful">Inappropriate or Disrespectful Language</option>
                <option value="Privacy Violation">Exposing Private Health Information</option>
                <option value="Spam / Commercial Promotion">Spam or Commercial Promotion</option>
              </select>
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-2 text-xs">
              <button
                onClick={() => {
                  setReportingPostId(null);
                  setReportingCommentTarget(null);
                }}
                className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 rounded-lg font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReport}
                className="px-3.5 py-1.5 bg-rose-600 text-white rounded-lg font-semibold hover:bg-rose-700 shadow-xs"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
