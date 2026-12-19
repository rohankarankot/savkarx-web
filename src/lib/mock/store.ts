"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  SEED_ALERTS,
  SEED_CONTACT_EVENTS,
  SEED_REVIEWS,
} from "./data";
import type {
  ContactChannel,
  ContactEvent,
  Farm,
  Listing,
  Review,
  SavedAlert,
  User,
  UserRole,
} from "./types";

interface MockStoreState {
  user: User | null;
  hasCompletedOnboarding: boolean;
  savedListingIds: string[];
  alerts: SavedAlert[];
  customListings: Listing[];
  listingOverrides: Record<string, Partial<Listing>>;
  deletedListingIds: string[];
  reviews: Review[];
  contactEvents: ContactEvent[];
  farmOverrides: Record<string, Partial<Farm>>;
  lowBandwidth: boolean;

  setUser: (user: User | null) => void;
  updateUser: (patch: Partial<User>) => void;
  setRole: (role: UserRole) => void;
  completeOnboarding: () => void;

  toggleSavedListing: (listingId: string) => void;

  addAlert: (alert: Omit<SavedAlert, "id" | "createdAt">) => SavedAlert;
  updateAlert: (id: string, patch: Partial<SavedAlert>) => void;
  deleteAlert: (id: string) => void;

  addListing: (listing: Listing) => void;
  updateListing: (id: string, patch: Partial<Listing>) => void;
  deleteListing: (id: string) => void;

  addReview: (review: Omit<Review, "id" | "createdAt">) => Review;
  replyToReview: (reviewId: string, reply: string) => void;

  logContactEvent: (
    listingId: string,
    farmId: string,
    channel: ContactChannel
  ) => ContactEvent;

  updateFarm: (farmId: string, patch: Partial<Farm>) => void;
  setLowBandwidth: (enabled: boolean) => void;
}

export const useMockStore = create<MockStoreState>()(
  persist(
    (set, get) => ({
      user: null,
      hasCompletedOnboarding: false,
      savedListingIds: ["listing-1", "listing-2", "listing-5"],
      alerts: SEED_ALERTS,
      customListings: [],
      listingOverrides: {},
      deletedListingIds: [],
      reviews: SEED_REVIEWS,
      contactEvents: SEED_CONTACT_EVENTS,
      farmOverrides: {},
      lowBandwidth: false,

      setUser: (user) => set({ user }),

      updateUser: (patch) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...patch } : null,
        })),

      setRole: (role) =>
        set((state) => ({
          user: state.user ? { ...state.user, role } : null,
        })),

      completeOnboarding: () =>
        set((state) => ({
          hasCompletedOnboarding: true,
          user: state.user
            ? { ...state.user, hasCompletedOnboarding: true }
            : null,
        })),

      toggleSavedListing: (listingId) =>
        set((state) => {
          const exists = state.savedListingIds.includes(listingId);
          return {
            savedListingIds: exists
              ? state.savedListingIds.filter((id) => id !== listingId)
              : [listingId, ...state.savedListingIds],
          };
        }),

      addAlert: (alertInput) => {
        const newAlert: SavedAlert = {
          ...alertInput,
          id: `alert-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ alerts: [newAlert, ...state.alerts] }));
        return newAlert;
      },

      updateAlert: (id, patch) =>
        set((state) => ({
          alerts: state.alerts.map((a) =>
            a.id === id ? { ...a, ...patch } : a
          ),
        })),

      deleteAlert: (id) =>
        set((state) => ({
          alerts: state.alerts.filter((a) => a.id !== id),
        })),

      addListing: (listing) =>
        set((state) => ({
          customListings: [listing, ...state.customListings],
        })),

      updateListing: (id, patch) =>
        set((state) => {
          const isCustom = state.customListings.some((l) => l.id === id);
          if (isCustom) {
            return {
              customListings: state.customListings.map((l) =>
                l.id === id ? { ...l, ...patch } : l
              ),
            };
          }
          return {
            listingOverrides: {
              ...state.listingOverrides,
              [id]: { ...(state.listingOverrides[id] ?? {}), ...patch },
            },
          };
        }),

      deleteListing: (id) =>
        set((state) => ({
          customListings: state.customListings.filter((l) => l.id !== id),
          deletedListingIds: state.deletedListingIds.includes(id)
            ? state.deletedListingIds
            : [...state.deletedListingIds, id],
        })),

      addReview: (reviewInput) => {
        const newReview: Review = {
          ...reviewInput,
          id: `rev-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          reviews: [newReview, ...state.reviews],
          contactEvents: state.contactEvents.map((ce) =>
            ce.listingId === reviewInput.listingId
              ? { ...ce, hasReviewed: true }
              : ce
          ),
        }));
        return newReview;
      },

      replyToReview: (reviewId, reply) =>
        set((state) => ({
          reviews: state.reviews.map((r) =>
            r.id === reviewId && !r.sellerReply
              ? {
                  ...r,
                  sellerReply: reply,
                  sellerReplyAt: new Date().toISOString(),
                }
              : r
          ),
        })),

      logContactEvent: (listingId, farmId, channel) => {
        const userId = get().user?.id ?? "guest";
        const newEvent: ContactEvent = {
          id: `ce-${Date.now()}`,
          userId,
          listingId,
          farmId,
          channel,
          createdAt: new Date().toISOString(),
          hasReviewed: false,
        };
        set((state) => ({
          contactEvents: [newEvent, ...state.contactEvents],
        }));
        return newEvent;
      },

      updateFarm: (farmId, patch) =>
        set((state) => ({
          farmOverrides: {
            ...state.farmOverrides,
            [farmId]: { ...(state.farmOverrides[farmId] ?? {}), ...patch },
          },
        })),

      setLowBandwidth: (lowBandwidth) => set({ lowBandwidth }),
    }),
    {
      name: "savkar-mock-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        savedListingIds: state.savedListingIds,
        alerts: state.alerts,
        customListings: state.customListings,
        listingOverrides: state.listingOverrides,
        deletedListingIds: state.deletedListingIds,
        reviews: state.reviews,
        contactEvents: state.contactEvents,
        farmOverrides: state.farmOverrides,
        lowBandwidth: state.lowBandwidth,
      }),
    }
  )
);
