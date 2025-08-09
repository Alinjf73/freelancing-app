import { useForm } from "react-hook-form";
import TextField from "../../UI/TextField";
import RHFSelect from "../../UI/RHFSelect";
import { TagsInput } from "react-tag-input-component";
import { useState } from "react";
import DatePickerField from "../../UI/DatePickerField";
import useCategories from "../../hooks/useCategories";
import useCreateProject from "./useCreateProject";
import Loading from "../../UI/Loading";
import useEditProject from "./useEditProject";

function CreateProjectForm({ onClose, projectToEdit = {} }) {
  const { _id: editId } = projectToEdit;
  const isEditSession = Boolean(editId);

  const {
    title,
    description,
    budget,
    category,
    deadline,
    tags: prevTags,
  } = projectToEdit;

  let editValues = {};

  if (isEditSession) {
    editValues = {
      title,
      description,
      budget,
      category: category._id,
    };
  }

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({ defaultValues: editValues });

  const [tags, setTags] = useState(prevTags || []);
  const [date, setDate] = useState(new Date(deadline || ""));
  const { categories } = useCategories();
  const { isCreating, createProject } = useCreateProject();
  const { isEditing, editProject } = useEditProject();

  const onSubmit = (data) => {
    const newProject = {
      ...data,
      deadline: new Date(date).toISOString(),
      tags,
    };

    if (isEditSession) {
      editProject(
        { id: editId, newProject },
        {
          onSuccess: () => {
            onClose();
            reset();
          },
        }
      );
    } else {
      createProject(newProject, {
        onSuccess: () => {
          onClose();
          reset();
        },
      });
    }
  };

  return (
    <div>
      <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="عنوان"
          name="title"
          type="text"
          register={register}
          required
          validationSchema={{
            required: "عنوان ضروری است",
            minLength: {
              value: 10,
              message: "طول عنوان حداقل 10 کاراکتر میباشد",
            },
          }}
          errors={errors}
        />

        <TextField
          label="توضیحات"
          name="description"
          type="text"
          register={register}
          required
          validationSchema={{
            required: "توضیحات ضروری است",
            minLength: {
              value: 20,
              message: "طول توضیحات حداقل 15 کاراکتر میباشد",
            },
          }}
          errors={errors}
        />

        <TextField
          label="بودجه"
          name="budget"
          type="number"
          register={register}
          required
          validationSchema={{
            required: "بودجه ضروری است",
          }}
          errors={errors}
        />

        <RHFSelect
          label="دسته بندی"
          name="category"
          options={categories}
          register={register}
          required
        />

        <div>
          <label className="mb-2 block text-seconday-700">تگ ها</label>
          <TagsInput value={tags} onChange={setTags} name="tags" />
        </div>

        <DatePickerField label="ددلاین" date={date} setDate={setDate} />

        <button type="submit" className="btn btn--primary w-full">
          {isCreating ? <Loading /> : "تایید"}
        </button>
      </form>
    </div>
  );
}

export default CreateProjectForm;
