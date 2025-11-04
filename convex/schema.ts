import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    documents: defineTable({
        title: v.string(),
        initialContent: v.optional(v.string()),
        ownerId: v.string(),
        roomId: v.optional(v.string()),
        organizationId: v.optional(v.string()),
        sharedWith: v.optional(v.array(v.string())),
    })
        .index("by_owner_id", ["ownerId"])
        .index("by_organization_id", ["organizationId"])
        .searchIndex("search_title", {
            searchField: "title",
            filterFields: ["ownerId", "organizationId"],
        }),
    textVersions: defineTable({
        documentId: v.id("documents"),
        content: v.string(), // The text content at that version
        position: v.number(), // Start position of the text
        length: v.number(), // Length of the text
        createdAt: v.number(), // Timestamp
        createdBy: v.string(), // User ID who created this version
    })
        .index("by_document", ["documentId"])
        .index("by_document_position", ["documentId", "position"]),
    lockedParagraphs: defineTable({
        documentId: v.id("documents"),
        position: v.number(), // Start position of the paragraph
        length: v.number(), // Length of the paragraph
        lockedBy: v.string(), // User ID who locked it
        lockedAt: v.number(), // Timestamp when locked
    })
        .index("by_document", ["documentId"])
        .index("by_document_position", ["documentId", "position"]),
});
