"use client";

import type { FormsContent } from "@/content/shared/forms/get";
import { useState } from "react";
import { withForm } from "./form-context";
import { EVENT_DEFAULT_VALUES } from "./schema";

export const EventDetailsSection = withForm({
  defaultValues: EVENT_DEFAULT_VALUES,
  props: {} as { copy: FormsContent },
  render: function Render({ form, copy }) {
    const [todayIso] = useState(() => new Date().toISOString().slice(0, 10));

    return (
      <>
        <form.AppField name="eventName">
          {field => (
            <field.FormTextField
              id="event-eventName"
              label={copy.fields.eventName}
              placeholder={copy.fields.eventNamePlaceholder}
              copy={copy}
            />
          )}
        </form.AppField>

        <div className="grid gap-6 sm:grid-cols-2">
          <form.AppField name="eventDate">
            {field => (
              <field.FormTextField
                id="event-eventDate"
                label={copy.fields.eventDate}
                type="date"
                min={todayIso}
                copy={copy}
              />
            )}
          </form.AppField>
          <form.AppField name="eventTime">
            {field => (
              <field.FormTextField
                id="event-eventTime"
                label={copy.fields.eventTime}
                placeholder={copy.fields.eventTimePlaceholder}
                copy={copy}
              />
            )}
          </form.AppField>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <form.AppField name="eventLocation">
            {field => (
              <field.FormTextField
                id="event-eventLocation"
                label={copy.fields.eventLocation}
                copy={copy}
              />
            )}
          </form.AppField>
          <form.AppField name="eventDuration">
            {field => (
              <>
                <field.FormTextField
                  id="event-eventDuration"
                  label={copy.fields.eventDuration}
                  placeholder={copy.fields.eventDurationPlaceholder}
                  list="event-duration-presets"
                  copy={copy}
                />
                <datalist id="event-duration-presets">
                  {copy.eventDurationPresets.map(preset => (
                    <option key={preset} value={preset} />
                  ))}
                </datalist>
              </>
            )}
          </form.AppField>
        </div>

        <form.AppField name="eventAudience">
          {field => (
            <field.FormTextField
              id="event-eventAudience"
              label={copy.fields.eventAudience}
              placeholder={copy.fields.eventAudiencePlaceholder}
              copy={copy}
            />
          )}
        </form.AppField>

        <form.AppField name="eventNotes">
          {field => (
            <field.FormTextareaField
              id="event-eventNotes"
              label={copy.fields.eventNotes}
              rows={4}
              placeholder={copy.fields.eventNotesPlaceholder}
              copy={copy}
            />
          )}
        </form.AppField>
      </>
    );
  },
});
