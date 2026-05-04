import eventModel from "../models/eventModel.js";
import mongoose from "mongoose";

// Create Event
export const createEvent = async (req, res) => {
  try {
    const { eventName, clientName, eventDate, startTime, endTime, venue, guestCount, eventType, status, description } = req.body;
    const userId = req.id;
    const userRole = req.role;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can create an event",
        success: false,
        data: null,
      });
    }

    // Same venue + same date conflict check
    const conflict = await eventModel.findOne({
      venue: { $regex: new RegExp(`^${venue}$`, "i") },
      eventDate: new Date(eventDate),
    });

    if (conflict) {
      return res.status(400).json({
        message: "This venue is already booked on the selected date",
        success: false,
        data: null,
      });
    }

    const newEvent = await eventModel.create({
      eventName,
      clientName,
      eventDate,
      startTime,
      endTime,
      venue,
      guestCount,
      eventType,
      status,
      description,
    });

    if (!newEvent) {
      return res.status(400).json({
        message: "Event not created",
        success: false,
        data: null,
      });
    }

    res.status(201).json({
      message: "Event created successfully",
      success: true,
      data: newEvent,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};

// Update Event
export const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { eventName, clientName, eventDate, startTime, endTime, venue, guestCount, eventType, status, description } = req.body;
    const userId = req.id;
    const userRole = req.role;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Event ID",
        success: false,
        data: null,
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can update an event",
        success: false,
        data: null,
      });
    }

    const event = await eventModel.findById(id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
        success: false,
        data: null,
      });
    }

    // Venue + date conflict check (excluding current event)
    if (venue || eventDate) {
      const checkVenue = venue || event.venue;
      const checkDate = eventDate ? new Date(eventDate) : event.eventDate;

      const conflict = await eventModel.findOne({
        venue: { $regex: new RegExp(`^${checkVenue}$`, "i") },
        eventDate: checkDate,
        _id: { $ne: id },
      });

      if (conflict) {
        return res.status(400).json({
          message: "This venue is already booked on the selected date",
          success: false,
          data: null,
        });
      }
    }

    if (eventName) event.eventName = eventName;
    if (clientName) event.clientName = clientName;
    if (eventDate) event.eventDate = eventDate;
    if (startTime) event.startTime = startTime;
    if (endTime) event.endTime = endTime;
    if (venue) event.venue = venue;
    if (guestCount !== undefined) event.guestCount = guestCount;
    if (eventType) event.eventType = eventType;
    if (status) event.status = status;
    if (description) event.description = description;

    await event.save();

    res.status(200).json({
      message: "Event updated successfully",
      success: true,
      data: event,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};

// Get All Events
export const getAllEvents = async (req, res) => {
  try {
    const userId = req.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    const events = await eventModel.find().sort({ eventDate: 1 }); // nearest event first

    if (events.length === 0) {
      return res.status(404).json({
        message: "No events found",
        success: false,
        data: null,
      });
    }

    res.status(200).json({
      message: "Events fetched successfully",
      success: true,
      data: events,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};

// Get Single Event
export const getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Event ID",
        success: false,
        data: null,
      });
    }

    const event = await eventModel.findById(id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
        success: false,
        data: null,
      });
    }

    res.status(200).json({
      message: "Event fetched successfully",
      success: true,
      data: event,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};

// Delete Event
export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.id;
    const userRole = req.role;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
        success: false,
        data: null,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Event ID",
        success: false,
        data: null,
      });
    }

    if (userRole !== "admin" && userRole !== "manager") {
      return res.status(403).json({
        message: "Forbidden - Only admin or manager can delete an event",
        success: false,
        data: null,
      });
    }

    const deletedEvent = await eventModel.findByIdAndDelete(id);

    if (!deletedEvent) {
      return res.status(404).json({
        message: "Event not found",
        success: false,
        data: null,
      });
    }

    res.status(200).json({
      message: "Event deleted successfully",
      success: true,
      data: deletedEvent,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
      success: false,
      data: null,
    });
  }
};

// Search Events
export const searchEvents = async (req, res) => {
  try {
    const searchTerm = req.query.search;

    if (!searchTerm) {
      return res.status(400).json({
        success: false,
        message: "Search term is required",
      });
    }

    const findData = {
      $or: [
        { eventName: { $regex: searchTerm, $options: "i" } },
        { clientName: { $regex: searchTerm, $options: "i" } },
        { venue: { $regex: searchTerm, $options: "i" } },
        { eventType: { $regex: searchTerm, $options: "i" } },
        { status: { $regex: searchTerm, $options: "i" } },
      ],
    };

    const results = await eventModel.find(findData).sort({ eventDate: 1 });

    if (!results || results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No events found",
      });
    }

    res.status(200).json({
      success: true,
      data: results,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};