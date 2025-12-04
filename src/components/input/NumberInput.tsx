import type { InputFieldProps } from "@/@types/input";
import { capitalizeFirstLetter } from "@/utils/capitalize";
import { Stack, Input, Text, HStack } from "@chakra-ui/react";
import { Controller, type FieldValues } from "react-hook-form";

const NumberInput = <T extends FieldValues>({
  placeholder,
  label,
  control,
  type,
  name,
  errors,
  required,
  toUpperCaseFirstLetter,
}: InputFieldProps<T>) => {
  return (
    <Stack gap={3}>
      <HStack gap={"1"}>
        <Text fontWeight={"medium"} color={"gray.800"}>
          {label}
        </Text>
        {required && (
          <Text fontWeight={"bolder"} color={"red"}>
            *
          </Text>
        )}
      </HStack>
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => (
          <Input
            placeholder={placeholder}
            type={type}
            border={errors && "1px solid red"}
            outline={"none"}
            value={toUpperCaseFirstLetter ? capitalizeFirstLetter(value) : value}
            onChange={onChange}
          />
        )}
      ></Controller>
      {errors && <Text color={"red"}>{errors.message}</Text>}
    </Stack>
  );
};

export default NumberInput;
