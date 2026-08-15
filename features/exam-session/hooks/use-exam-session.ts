"use client"

import { useState, useEffect, useCallback } from "react"
import { ExamSessionState, ExamQuestion, AnswerPayload } from "../types"

const STORAGE_KEY_PREFIX = "cbt_session_"

export function useExamSession(initialState: Omit<ExamSessionState, "answers" | "flaggedQuestionIds" | "currentQuestionIndex" | "syncStatus" | "pendingSyncQueue" | "isSubmitted">) {
  const storageKey = `${STORAGE_KEY_PREFIX}${initialState.examId}`

  // State initialization with localStorage recovery
  const [session, setSession] = useState<ExamSessionState>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(storageKey)
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          return {
            ...initialState,
            ...parsed,
            syncStatus: "synced",
          }
        } catch (e) {
          console.error("Failed to parse saved CBT session", e)
        }
      }
    }

    return {
      ...initialState,
      answers: {},
      flaggedQuestionIds: [],
      currentQuestionIndex: 0,
      syncStatus: "synced",
      pendingSyncQueue: [],
      isSubmitted: false,
    }
  })

  // Auto-persist to localStorage on state changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          answers: session.answers,
          flaggedQuestionIds: session.flaggedQuestionIds,
          currentQuestionIndex: session.currentQuestionIndex,
          isSubmitted: session.isSubmitted,
          startTime: session.startTime,
        })
      )
    }
  }, [session.answers, session.flaggedQuestionIds, session.currentQuestionIndex, session.isSubmitted, session.startTime, storageKey])

  // Select or toggle an answer for a question
  const selectAnswer = useCallback((questionId: string, optionId: string) => {
    setSession((prev) => {
      const currentSelected = prev.answers[questionId]
      const newOptionId = currentSelected === optionId ? "" : optionId

      const newAnswers = { ...prev.answers }
      if (newOptionId) {
        newAnswers[questionId] = newOptionId
      } else {
        delete newAnswers[questionId]
      }

      const payload: AnswerPayload = {
        questionId,
        selectedOptionId: newOptionId || null,
        timestamp: Date.now(),
      }

      return {
        ...prev,
        answers: newAnswers,
        syncStatus: "syncing",
        pendingSyncQueue: [...prev.pendingSyncQueue, payload],
      }
    })

    // Simulate background sync worker
    setTimeout(() => {
      setSession((prev) => ({
        ...prev,
        syncStatus: "synced",
        pendingSyncQueue: [],
      }))
    }, 600)
  }, [])

  // Toggle flag status for current or specified question
  const toggleFlag = useCallback((questionId: string) => {
    setSession((prev) => {
      const isFlagged = prev.flaggedQuestionIds.includes(questionId)
      const newFlags = isFlagged
        ? prev.flaggedQuestionIds.filter((id) => id !== questionId)
        : [...prev.flaggedQuestionIds, questionId]

      return {
        ...prev,
        flaggedQuestionIds: newFlags,
      }
    })
  }, [])

  // Navigation handlers
  const goToQuestion = useCallback((index: number) => {
    setSession((prev) => {
      if (index < 0 || index >= prev.questions.length) return prev
      return { ...prev, currentQuestionIndex: index }
    })
  }, [])

  const nextQuestion = useCallback(() => {
    setSession((prev) => {
      if (prev.currentQuestionIndex < prev.questions.length - 1) {
        return { ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 }
      }
      return prev
    })
  }, [])

  const previousQuestion = useCallback(() => {
    setSession((prev) => {
      if (prev.currentQuestionIndex > 0) {
        return { ...prev, currentQuestionIndex: prev.currentQuestionIndex - 1 }
      }
      return prev
    })
  }, [])

  // Submit exam
  const submitExam = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      isSubmitted: true,
      syncStatus: "synced",
    }))
  }, [])

  const currentQuestion: ExamQuestion | undefined = session.questions[session.currentQuestionIndex]
  const answeredCount = Object.keys(session.answers).length
  const totalQuestions = session.questions.length
  const unansweredCount = totalQuestions - answeredCount
  const flaggedCount = session.flaggedQuestionIds.length

  return {
    session,
    currentQuestion,
    answeredCount,
    totalQuestions,
    unansweredCount,
    flaggedCount,
    selectAnswer,
    toggleFlag,
    goToQuestion,
    nextQuestion,
    previousQuestion,
    submitExam,
  }
}
