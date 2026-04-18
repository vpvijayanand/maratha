// ═══ MATHAT PLATFORM — TYPE DEFINITIONS ═══

export type UserRole = 'guest' | 'user' | 'admin';
export type SubscriptionTier = 'basic' | 'silver' | 'gold';
export type ProfileStatus = 'pending' | 'approved' | 'rejected';
export type Gender = 'male' | 'female';
export type MaritalStatus = 'never_married' | 'divorced' | 'widowed';
export type Complexion = 'fair' | 'wheatish' | 'dark';
export type FoodPreference = 'vegetarian' | 'non_vegetarian' | 'eggetarian';
export type EmploymentType = 'salaried' | 'business' | 'self_employed' | 'student' | 'not_working';
export type FamilyType = 'joint' | 'nuclear';
export type FamilyStatus = 'middle_class' | 'upper_middle' | 'affluent';
export type FamilyValues = 'orthodox' | 'moderate' | 'liberal';
export type RelocateWilling = 'yes' | 'no' | 'open';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  subscription: SubscriptionTier;
  profileId?: string;
  avatar?: string;
  isVerified: boolean;
  createdAt: string;
  lastActive: string;
}

export interface BasicDetails {
  fullName: string;
  gender: Gender;
  dateOfBirth: string;
  maritalStatus: MaritalStatus;
  motherTongue: string;
  religion: string;
}

export interface PhysicalDetails {
  heightCm: number;
  weightKg: number;
  complexion: Complexion;
  foodPreference: FoodPreference;
  bodyType?: string;
  physicalDisability?: string;
}

export interface CareerDetails {
  employmentType: EmploymentType;
  companyName?: string;
  designation?: string;
  workLocation?: string;
  annualIncome?: string;
}

export interface EducationDetails {
  highestQualification: string;
  fieldOfStudy: string;
  institutionName: string;
  graduationYear: number;
}

export interface Sibling {
  name: string;
  gender: Gender;
  maritalStatus: MaritalStatus;
  occupation: string;
}

export interface FamilyDetails {
  familyType: FamilyType;
  fatherName: string;
  fatherOccupation: string;
  fatherAlive: boolean;
  motherName: string;
  motherOccupation: string;
  motherAlive: boolean;
  siblings: Sibling[];
  familyStatus: FamilyStatus;
  familyValues: FamilyValues;
}

export interface LocationDetails {
  country: string;
  state: string;
  city: string;
  area?: string;
  nativePlace?: string;
  willingToRelocate: RelocateWilling;
}

export interface AstrologyDetails {
  dateOfBirth: string;
  birthTime: string;
  birthPlace: string;
  latitude?: number;
  longitude?: number;
  lagna?: string;
  rasi?: string;
  natchathiram?: string;
  padam?: number;
  rasiChart?: Record<string, string[]>;
  navamsaChart?: Record<string, string[]>;
}

export interface Expectations {
  ageRange: [number, number];
  heightRange: [number, number];
  complexionPreference: Complexion[];
  foodPreference: FoodPreference[];
  educationPreference: string;
  employmentPreference: EmploymentType[];
  incomePreference?: string;
  locationPreference?: string;
  minimumMatch: number;
  notes?: string;
}

export interface ProfilePhoto {
  id: string;
  url: string;
  isPrivate: boolean;
  order: number;
}

export interface Profile {
  id: string;
  userId: string;
  status: ProfileStatus;
  basic: BasicDetails;
  physical: PhysicalDetails;
  career: CareerDetails;
  education: EducationDetails;
  family: FamilyDetails;
  location: LocationDetails;
  astrology: AstrologyDetails;
  expectations: Expectations;
  photos: ProfilePhoto[];
  matchScore: number;
  isVerified: boolean;
  isPremium: boolean;
  completeness: number;
  createdAt: string;
  updatedAt: string;
}

export interface Porutham {
  key: string;
  tamil: string;
  english: string;
  description: string;
  max: number;
  score: number;
  passed: boolean;
  detail: string;
}

export interface MatchResult {
  profileId: string;
  profile: Profile;
  totalScore: number;
  poruthams: Porutham[];
  poruthamScore: number;
  poruthamTotal: number;
}

export interface ChatConversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar?: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  createdAt: string;
  read: boolean;
}

export interface NewsPost {
  id: string;
  title: string;
  titleTamil: string;
  content: string;
  contentTamil: string;
  category: 'events' | 'obituary' | 'achievements' | 'community_updates' | 'matrimony_tips';
  image?: string;
  tags: string[];
  authorId: string;
  createdAt: string;
  updatedAt: string;
}

export interface LearningArticle {
  id: string;
  title: string;
  titleTamil: string;
  content: string;
  contentTamil: string;
  category: 'culture' | 'astrology' | 'history' | 'rituals';
  image?: string;
  createdAt: string;
}

export interface Advertisement {
  id: string;
  title: string;
  titleTamil?: string;
  description: string;
  image?: string;
  type: 'wedding_invitation' | 'festival_greeting' | 'business_ad' | 'community_event';
  link?: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  nameTamil: string;
  tier: SubscriptionTier;
  price: number;
  currency: string;
  period: string;
  features: string[];
  profileViewLimit: number;
  chatLimit: number;
  isPopular?: boolean;
}

export interface AdminStats {
  totalUsers: number;
  activeThisMonth: number;
  newThisWeek: number;
  pendingApprovals: number;
  totalSubscriptions: { basic: number; silver: number; gold: number };
  revenue: number;
}

export interface Notification {
  id: string;
  type: 'interest_received' | 'match_found' | 'message' | 'profile_approved' | 'subscription' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface FilterOptions {
  ageRange: [number, number];
  heightRange: [number, number];
  complexion: Complexion[];
  foodPreference: FoodPreference[];
  employmentType: EmploymentType[];
  incomeRange?: [number, number];
  state?: string;
  city?: string;
  familyType?: FamilyType;
  rasi: string[];
  natchathiram: string[];
  minimumMatch: number;
  sortBy: 'score' | 'age' | 'joinDate' | 'lastActive';
}
