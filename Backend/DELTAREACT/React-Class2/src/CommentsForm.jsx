import React from "react";
import { useFormik } from "formik";

const validate = (values) => {
  const errors = {};

  if (!values.username) {
    errors.username = "Username is required";
  } else if (values.username.length > 15) {
    errors.username = "Must be 15 characters or less";
  }

  if (!values.Remarks) {
    errors.Remarks = "Remarks are required";
  }

  return errors;
};

export default function CommentsForm({ onAddComment }) {
  const formik = useFormik({
    initialValues: {
      username: "",
      Remarks: "",
      Rating: 5,
    },

    validate,

    onSubmit: (values, { resetForm }) => {
      onAddComment(values);

      console.log("Comment Added:", values);

      resetForm();
    },
  });

  return (
    <div>
      <h1>Comments Form</h1>

      <hr />

      <form onSubmit={formik.handleSubmit}>
        <label htmlFor="username">Name: </label>

        <input
          type="text"
          id="username"
          name="username"
          placeholder="Enter your username"
          value={formik.values.username}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.username && formik.errors.username ? (
          <div style={{ color: "red" }}>
            {formik.errors.username}
          </div>
        ) : null}

        <br />
        <br />

        <textarea
          name="Remarks"
          id="Remarks"
          cols="30"
          rows="10"
          placeholder="Enter your Remarks"
          value={formik.values.Remarks}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.Remarks && formik.errors.Remarks ? (
          <div style={{ color: "red" }}>
            {formik.errors.Remarks}
          </div>
        ) : null}

        <br />
        <br />

        <label htmlFor="Rating">Rating: </label>

        <input
          type="number"
          id="Rating"
          name="Rating"
          min="1"
          max="5"
          value={formik.values.Rating}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        <br />
        <br />

        <button type="submit">Add Comment</button>
      </form>
    </div>
  );
}